$ErrorActionPreference = 'Stop'
# Version: bump both for every release. versionCode must always grow, and the
# GitHub release tag must be "v" + versionName so the app can see the update.
$verCode = 91
$verName = '16.3'

$root = $PSScriptRoot
Set-Location $root
$sdk = "$env:LOCALAPPDATA\Android\Sdk"
$bt = "$sdk\build-tools\35.0.0"
$aj = "$sdk\platforms\android-35\android.jar"
$out = "$root\build"
if (Test-Path $out) { Remove-Item -Recurse -Force $out }
New-Item -ItemType Directory -Force "$out\classes", "$out\dex" | Out-Null

$env:PYTHONIOENCODING = 'utf-8'
& python "$root\assemble.py"
if ($LASTEXITCODE) { throw 'assemble failed' }

& "$bt\aapt2.exe" compile --dir "$root\res" -o "$out\res.zip"
if ($LASTEXITCODE) { throw 'aapt2 compile failed' }
# Assets are added below by hand: aapt2 -A on Windows writes "assets/img\x.jpg"
# (backslashes), which Android cannot open.
& "$bt\aapt2.exe" link -o "$out\base.apk" -I $aj --manifest "$root\AndroidManifest.xml" --min-sdk-version 24 --target-sdk-version 34 --version-code $verCode --version-name $verName "$out\res.zip"
if ($LASTEXITCODE) { throw 'aapt2 link failed' }

$java = @((Get-ChildItem -Recurse "$root\src" -Filter *.java).FullName)
& javac -encoding UTF-8 -source 8 -target 8 -Xlint:-options -nowarn -classpath $aj -d "$out\classes" @java
if ($LASTEXITCODE) { throw 'javac failed' }
$classes = Get-ChildItem -Recurse "$out\classes" -Filter *.class | ForEach-Object { $_.FullName }
& "$bt\d8.bat" --release --min-api 24 --lib $aj --output "$out\dex" @classes
if ($LASTEXITCODE) { throw 'd8 failed' }

Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$zip = [IO.Compression.ZipFile]::Open("$out\base.apk", 'Update')
[void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, "$out\dex\classes.dex", 'classes.dex')
$assets = (Resolve-Path "$root\assets").Path
Get-ChildItem -Recurse -File $assets | ForEach-Object {
  $rel = $_.FullName.Substring($assets.Length + 1).Replace('\', '/')
  $level = if ($_.Extension -match '^\.(jpg|jpeg|png|woff2)$') { [IO.Compression.CompressionLevel]::NoCompression } else { [IO.Compression.CompressionLevel]::Optimal }
  [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $_.FullName, "assets/$rel", $level)
}
$bad = @($zip.Entries | Where-Object { $_.FullName.Contains('\') })
$zip.Dispose()
if ($bad.Count) { throw "backslash paths in APK: $($bad[0].FullName)" }

& "$bt\zipalign.exe" -f -p 4 "$out\base.apk" "$out\aligned.apk"
if ($LASTEXITCODE) { throw 'zipalign failed' }

# Always sign with the same key, or phones refuse the update.
# The keystore and its password are never stored in this repository.
$ks = if ($env:DG_KEYSTORE) { $env:DG_KEYSTORE } else { "$root\..\..\dubai-guide-keystore\release.keystore" }
if (-not (Test-Path $ks)) { throw "keystore not found: $ks" }
if (-not $env:DG_KS_PASS) { throw 'set $env:DG_KS_PASS to the keystore password' }
New-Item -ItemType Directory -Force "$root\..\dist" | Out-Null
$apk = "$root\..\dist\DubaiGuide-v$verName.apk"
& "$bt\apksigner.bat" sign --ks $ks --ks-pass env:DG_KS_PASS --key-pass env:DG_KS_PASS --out $apk "$out\aligned.apk"
if ($LASTEXITCODE) { throw 'apksigner failed' }
& "$bt\apksigner.bat" verify $apk
if ($LASTEXITCODE) { throw 'verify failed' }
Get-Item $apk | Select-Object Name, Length





