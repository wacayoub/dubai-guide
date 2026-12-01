package ma.wacayoub.dubaitrip;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.net.Uri;
import android.os.Bundle;
import android.util.TypedValue;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.HorizontalScrollView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import java.util.ArrayList;
import java.util.List;

/**
 * One tap, every site: loads the same hotel search on all booking sites at the
 * same time, each in its own tab, so the user only switches tabs to compare.
 */
public class MultiSearchActivity extends Activity {
    private static final int BLUE = Color.parseColor("#003580");
    private static final int LINK = Color.parseColor("#006ce4");
    private static final int YELLOW = Color.parseColor("#febb02");

    private final List<WebView> webs = new ArrayList<>();
    private final List<Button> tabs = new ArrayList<>();
    private final List<String> names = new ArrayList<>();
    private final List<Integer> progress = new ArrayList<>();
    private ProgressBar bar;
    private int current = 0;

    @Override
    protected void onCreate(Bundle state) {
        super.onCreate(state);
        getWindow().setStatusBarColor(BLUE);
        getWindow().setNavigationBarColor(BLUE);

        List<String> urls = new ArrayList<>();
        ArrayList<String> items = getIntent().getStringArrayListExtra("items");
        if (items != null) for (String s : items) {
            int i = s.indexOf('|');
            if (i < 0) continue;
            names.add(s.substring(0, i));
            urls.add(s.substring(i + 1));
        }
        String title = getIntent().getStringExtra("title");
        if (urls.isEmpty()) { finish(); return; }

        LinearLayout root = new LinearLayout(this);
        root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(Color.WHITE);

        // header: close · title · open in app
        LinearLayout head = new LinearLayout(this);
        head.setOrientation(LinearLayout.HORIZONTAL);
        head.setGravity(Gravity.CENTER_VERTICAL);
        head.setBackgroundColor(BLUE);
        head.setPadding(dp(8), dp(8), dp(8), dp(4));
        head.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);

        Button close = flat("✕", Color.WHITE);
        close.setOnClickListener(v -> finish());
        head.addView(close, new LinearLayout.LayoutParams(dp(44), dp(40)));

        TextView t = new TextView(this);
        t.setText(title != null ? title : "كل المواقع");
        t.setTextColor(Color.WHITE);
        t.setTextSize(TypedValue.COMPLEX_UNIT_SP, 15);
        t.setTypeface(Typeface.DEFAULT_BOLD);
        t.setSingleLine(true);
        head.addView(t, new LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1));

        Button ext = flat("افتح في التطبيق", Color.parseColor("#1a1a1a"));
        GradientDrawable yb = new GradientDrawable();
        yb.setColor(YELLOW);
        yb.setCornerRadius(dp(4));
        ext.setBackground(yb);
        ext.setTextSize(TypedValue.COMPLEX_UNIT_SP, 12.5f);
        ext.setOnClickListener(v -> {
            String u = webs.get(current).getUrl();
            if (u == null) return;
            try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse(u))); }
            catch (Exception e) { Toast.makeText(this, u, Toast.LENGTH_LONG).show(); }
        });
        head.addView(ext, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(36)));
        root.addView(head);

        // site tabs
        HorizontalScrollView hs = new HorizontalScrollView(this);
        hs.setHorizontalScrollBarEnabled(false);
        hs.setBackgroundColor(BLUE);
        LinearLayout strip = new LinearLayout(this);
        strip.setOrientation(LinearLayout.HORIZONTAL);
        strip.setPadding(dp(6), dp(2), dp(6), dp(8));
        strip.setLayoutDirection(View.LAYOUT_DIRECTION_RTL);
        for (int i = 0; i < names.size(); i++) {
            final int idx = i;
            Button b = flat(names.get(i) + "  …", Color.WHITE);
            b.setTextSize(TypedValue.COMPLEX_UNIT_SP, 13);
            b.setOnClickListener(v -> select(idx));
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, dp(36));
            lp.setMarginEnd(dp(6));
            strip.addView(b, lp);
            tabs.add(b);
            progress.add(0);
        }
        hs.addView(strip);
        root.addView(hs);

        bar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        bar.setMax(100);
        root.addView(bar, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, dp(3)));

        FrameLayout frame = new FrameLayout(this);
        root.addView(frame, new LinearLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, 0, 1));

        // every site starts loading now, in parallel
        for (int i = 0; i < urls.size(); i++) {
            WebView w = makeWeb(i);
            w.setVisibility(View.INVISIBLE);
            frame.addView(w, new FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT));
            webs.add(w);
            w.loadUrl(urls.get(i));
        }
        setContentView(root);
        select(0);
    }

    private WebView makeWeb(final int idx) {
        WebView w = new WebView(this);
        WebSettings s = w.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setSupportMultipleWindows(false);
        s.setJavaScriptCanOpenWindowsAutomatically(false);
        w.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                return outside(view, req.getUrl());
            }

            @SuppressWarnings("deprecation")
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, String url) {
                return outside(view, Uri.parse(url));
            }
        });
        w.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int p) {
                progress.set(idx, p);
                tabs.get(idx).setText(names.get(idx) + (p >= 100 ? "  ✓" : "  …"));
                if (idx == current) bar.setProgress(p);
            }
        });
        return w;
    }

    // web pages stay in the tab; app links (intent://, market://, tel:) go to the phone
    private boolean outside(WebView view, Uri u) {
        String sc = u.getScheme();
        if ("http".equals(sc) || "https".equals(sc)) return false;
        try {
            if ("intent".equals(sc)) {
                Intent i = Intent.parseUri(u.toString(), Intent.URI_INTENT_SCHEME);
                try { startActivity(i); }
                catch (Exception e) {
                    String fb = i.getStringExtra("browser_fallback_url");
                    if (fb != null) view.loadUrl(fb);
                }
            } else {
                startActivity(new Intent(Intent.ACTION_VIEW, u));
            }
        } catch (Exception ignored) { }
        return true;
    }

    private void select(int idx) {
        current = idx;
        for (int i = 0; i < webs.size(); i++) {
            webs.get(i).setVisibility(i == idx ? View.VISIBLE : View.INVISIBLE);
            Button b = tabs.get(i);
            GradientDrawable g = new GradientDrawable();
            g.setCornerRadius(dp(18));
            if (i == idx) { g.setColor(Color.WHITE); b.setTextColor(LINK); }
            else { g.setColor(Color.TRANSPARENT); g.setStroke(dp(1), Color.parseColor("#80ffffff")); b.setTextColor(Color.WHITE); }
            b.setBackground(g);
        }
        bar.setProgress(progress.get(idx));
    }

    private Button flat(String text, int color) {
        Button b = new Button(this);
        b.setText(text);
        b.setAllCaps(false);
        b.setTextColor(color);
        b.setBackgroundColor(Color.TRANSPARENT);
        b.setPadding(dp(12), 0, dp(12), 0);
        b.setMinWidth(0);
        b.setMinimumWidth(0);
        b.setMinHeight(0);
        b.setMinimumHeight(0);
        b.setStateListAnimator(null);
        return b;
    }

    private int dp(float v) {
        return Math.round(TypedValue.applyDimension(TypedValue.COMPLEX_UNIT_DIP, v, getResources().getDisplayMetrics()));
    }

    @Override
    public void onBackPressed() {
        WebView w = webs.isEmpty() ? null : webs.get(current);
        if (w != null && w.canGoBack()) w.goBack();
        else super.onBackPressed();
    }

    @Override
    protected void onDestroy() {
        for (WebView w : webs) { w.stopLoading(); w.destroy(); }
        super.onDestroy();
    }
}
