package ma.wacayoub.dubaitrip;

import android.Manifest;
import android.app.Activity;
import android.app.DownloadManager;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.IntentFilter;
import android.database.Cursor;
import android.os.Build;
import android.os.Environment;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.GeolocationPermissions;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;

public class MainActivity extends Activity {
    // Bundled files are served from this https origin so the page is a secure
    // context (needed for geolocation) without any network access.
    private static final String HOST = "appassets.androidplatform.net";
    private static final int REQ_LOC = 7;

    private WebView web;
    private String geoOrigin;
    private GeolocationPermissions.Callback geoCallback;
    private long updId = -1;
    private BroadcastReceiver updRx;

    /** Lets the page read the installed version to compare with GitHub's latest release. */
    public class Bridge {
        @JavascriptInterface
        public String version() {
            try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionName; }
            catch (Exception e) { return ""; }
        }
    }

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(Color.parseColor("#0B1F24"));
        getWindow().setNavigationBarColor(Color.parseColor("#0B1F24"));
        web = new WebView(this);
        web.setBackgroundColor(Color.parseColor("#F4F6F5"));
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setGeolocationEnabled(true);
        s.setAllowFileAccess(false);
        s.setTextZoom(100);
        web.addJavascriptInterface(new Bridge(), "DG");

        web.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri u = request.getUrl();
                if (!HOST.equals(u.getHost())) return null;
                String path = u.getPath();
                if (path == null || path.equals("/")) path = "/index.html";
                path = path.substring(1);
                try {
                    InputStream in = getAssets().open(path);
                    WebResourceResponse r = new WebResourceResponse(mime(path), null, in);
                    HashMap<String, String> h = new HashMap<>();
                    h.put("Cache-Control", "no-cache");
                    h.put("Access-Control-Allow-Origin", "*");
                    r.setResponseHeaders(h);
                    return r;
                } catch (IOException e) {
                    return new WebResourceResponse("text/plain", "utf-8", 404, "Not Found", new HashMap<String, String>(), null);
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                return handle(request.getUrl());
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return handle(Uri.parse(url));
            }
        });

        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onGeolocationPermissionsShowPrompt(String origin, GeolocationPermissions.Callback callback) {
                if (checkSelfPermission(Manifest.permission.ACCESS_FINE_LOCATION) == PackageManager.PERMISSION_GRANTED
                        || checkSelfPermission(Manifest.permission.ACCESS_COARSE_LOCATION) == PackageManager.PERMISSION_GRANTED) {
                    callback.invoke(origin, true, false);
                } else {
                    geoOrigin = origin;
                    geoCallback = callback;
                    requestPermissions(new String[]{
                            Manifest.permission.ACCESS_FINE_LOCATION,
                            Manifest.permission.ACCESS_COARSE_LOCATION}, REQ_LOC);
                }
            }
        });

        setContentView(web);
        if (state != null) {
            web.restoreState(state);
        } else {
            web.loadUrl("https://" + HOST + "/index.html");
        }
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] perms, int[] results) {
        if (code != REQ_LOC || geoCallback == null) return;
        boolean ok = false;
        for (int r : results) ok |= (r == PackageManager.PERMISSION_GRANTED);
        geoCallback.invoke(geoOrigin, ok, false);
        geoCallback = null;
    }

    private static String mime(String p) {
        String l = p.toLowerCase();
        if (l.endsWith(".html")) return "text/html";
        if (l.endsWith(".js")) return "application/javascript";
        if (l.endsWith(".css")) return "text/css";
        if (l.endsWith(".jpg") || l.endsWith(".jpeg")) return "image/jpeg";
        if (l.endsWith(".png")) return "image/png";
        if (l.endsWith(".woff2")) return "font/woff2";
        if (l.endsWith(".json")) return "application/json";
        if (l.endsWith(".svg")) return "image/svg+xml";
        return "application/octet-stream";
    }

    // Keep the app's own pages inside; hand every other link (Maps, Play Store,
    // phone numbers, official sites) to the matching app on the phone.
    private boolean handle(Uri uri) {
        if (HOST.equals(uri.getHost())) return false;
        String scheme = uri.getScheme();
        if ("dgupdate".equals(scheme)) {
            startUpdate(uri.getQueryParameter("url"), uri.getQueryParameter("v"));
            return true;
        }
        if ("dgmulti".equals(scheme)) {
            Intent m = new Intent(this, MultiSearchActivity.class);
            m.putExtra("title", uri.getQueryParameter("t"));
            m.putStringArrayListExtra("items", new java.util.ArrayList<>(uri.getQueryParameters("s")));
            startActivity(m);
            return true;
        }
        if ("dgopen".equals(scheme)) {
            openApp(uri.getQueryParameter("pkg"), uri.getQueryParameter("name"));
            return true;
        }
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, uri));
        } catch (Exception e) {
            if ("google.navigation".equals(scheme)) {
                // No Google Maps app: open directions on the web instead.
                String q = uri.getSchemeSpecificPart().replaceFirst("^q=", "").split("&")[0];
                try {
                    startActivity(new Intent(Intent.ACTION_VIEW,
                            Uri.parse("https://www.google.com/maps/dir/?api=1&destination=" + q)));
                    return true;
                } catch (Exception ignored) { }
            }
            Toast.makeText(this, uri.toString(), Toast.LENGTH_LONG).show();
        }
        return true;
    }

    // Download the new APK from GitHub with the system downloader, then open the installer.
    // Android always asks the user to confirm the install; the new APK must carry the same signature.
    private void startUpdate(String url, String v) {
        if (url == null || !url.startsWith("https://github.com/")) return;
        if (Build.VERSION.SDK_INT >= 26 && !getPackageManager().canRequestPackageInstalls()) {
            Toast.makeText(this, "فعّل «السماح من هذا المصدر» لدليل دبي، ثم ارجع واضغط «تحديث» مرة أخرى", Toast.LENGTH_LONG).show();
            try { startActivity(new Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:" + getPackageName()))); }
            catch (Exception ignored) { }
            return;
        }
        final DownloadManager dm = (DownloadManager) getSystemService(Context.DOWNLOAD_SERVICE);
        DownloadManager.Request r = new DownloadManager.Request(Uri.parse(url));
        r.setTitle("دليل دبي " + (v != null ? v : ""));
        r.setDescription("تحديث التطبيق");
        r.setMimeType("application/vnd.android.package-archive");
        r.setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED);
        r.setDestinationInExternalFilesDir(this, Environment.DIRECTORY_DOWNLOADS, "DubaiGuide-" + (v != null ? v : "update") + "-" + System.currentTimeMillis() + ".apk");
        if (updRx == null) {
            updRx = new BroadcastReceiver() {
                @Override
                public void onReceive(Context c, Intent i) {
                    long id = i.getLongExtra(DownloadManager.EXTRA_DOWNLOAD_ID, -1);
                    if (id != updId) return;
                    boolean ok = false;
                    Cursor cur = dm.query(new DownloadManager.Query().setFilterById(id));
                    if (cur != null) {
                        if (cur.moveToFirst()) ok = cur.getInt(cur.getColumnIndex(DownloadManager.COLUMN_STATUS)) == DownloadManager.STATUS_SUCCESSFUL;
                        cur.close();
                    }
                    if (!ok) { Toast.makeText(MainActivity.this, "فشل تنزيل التحديث. تحقق من الإنترنت وحاول مرة أخرى.", Toast.LENGTH_LONG).show(); return; }
                    Uri apk = dm.getUriForDownloadedFile(id);
                    Intent inst = new Intent(Intent.ACTION_VIEW);
                    inst.setDataAndType(apk, "application/vnd.android.package-archive");
                    inst.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                    try { startActivity(inst); }
                    catch (Exception e) { Toast.makeText(MainActivity.this, "افتح التحديث من الإشعارات لتثبيته", Toast.LENGTH_LONG).show(); }
                }
            };
            IntentFilter f = new IntentFilter(DownloadManager.ACTION_DOWNLOAD_COMPLETE);
            if (Build.VERSION.SDK_INT >= 33) registerReceiver(updRx, f, Context.RECEIVER_EXPORTED);
            else registerReceiver(updRx, f);
        }
        updId = dm.enqueue(r);
        Toast.makeText(this, "جارٍ تنزيل التحديث… سيظهر طلب التثبيت عند الانتهاء", Toast.LENGTH_LONG).show();
    }

    @Override
    protected void onDestroy() {
        if (updRx != null) { try { unregisterReceiver(updRx); } catch (Exception ignored) { } }
        super.onDestroy();
    }

    // Launch an installed app by package; if missing, open its Google Play page.
    private void openApp(String pkg, String name) {
        if (pkg == null) return;
        try {
            Intent i = new Intent(Intent.ACTION_MAIN);
            i.addCategory(Intent.CATEGORY_LAUNCHER);
            i.setPackage(pkg);
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(i);
            return;
        } catch (Exception notInstalled) { }
        Toast.makeText(this, (name != null ? name : pkg) + " غير مثبت: ثبّته من Google Play", Toast.LENGTH_LONG).show();
        try {
            startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + pkg)));
        } catch (Exception e) {
            try {
                startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://play.google.com/store/apps/details?id=" + pkg)));
            } catch (Exception ignored) { }
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle out) {
        super.onSaveInstanceState(out);
        web.saveState(out);
    }

    @Override
    public void onBackPressed() {
        if (web.canGoBack()) web.goBack();
        else super.onBackPressed();
    }
}
