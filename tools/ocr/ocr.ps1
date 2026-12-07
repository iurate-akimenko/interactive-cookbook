param(
  [string]$SrcDir,
  [string]$OutFile,
  [int]$Start = 0,
  [int]$Count = 100000
)
# Recognise text on screenshots with the OCR engine built into Windows (Windows.Media.Ocr, Russian).
# Writes one JSON line per screenshot: file name, timestamp key, app, image size and recognised lines with coordinates.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null = [Windows.Storage.StorageFile, Windows.Storage, ContentType = WindowsRuntime]
$null = [Windows.Media.Ocr.OcrEngine, Windows.Foundation, ContentType = WindowsRuntime]
$null = [Windows.Graphics.Imaging.BitmapDecoder, Windows.Graphics, ContentType = WindowsRuntime]
$null = [Windows.Globalization.Language, Windows.Globalization, ContentType = WindowsRuntime]

$asTaskGeneric = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object {
  $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'
})[0]
function Await($op, [Type]$t) {
  $task = $asTaskGeneric.MakeGenericMethod($t).Invoke($null, @($op))
  $task.Wait(-1) | Out-Null
  $task.Result
}

$engine = [Windows.Media.Ocr.OcrEngine]::TryCreateFromLanguage([Windows.Globalization.Language]::new('ru'))

$files = Get-ChildItem -LiteralPath $SrcDir -File -Filter *.jpg | ForEach-Object {
  $m = [regex]::Match($_.Name, '^Screenshot_(\d{8})[-_](\d{6})_(.+)\.jpg$')
  [pscustomobject]@{ File = $_; Key = ($m.Groups[1].Value + $m.Groups[2].Value); App = $m.Groups[3].Value }
} | Sort-Object Key, { $_.File.Name }

$files = $files | Select-Object -Skip $Start -First $Count
$sw = New-Object System.IO.StreamWriter($OutFile, $true, (New-Object System.Text.UTF8Encoding($false)))
$i = $Start
foreach ($f in $files) {
  try {
    $sf = Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($f.File.FullName)) ([Windows.Storage.StorageFile])
    $stream = Await ($sf.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
    $dec = Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
    $bmp = Await ($dec.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
    $res = Await ($engine.RecognizeAsync($bmp)) ([Windows.Media.Ocr.OcrResult])
    $lines = @()
    foreach ($ln in $res.Lines) {
      $ws = $ln.Words
      $x0 = ($ws | ForEach-Object { $_.BoundingRect.X } | Measure-Object -Minimum).Minimum
      $y0 = ($ws | ForEach-Object { $_.BoundingRect.Y } | Measure-Object -Minimum).Minimum
      $y1 = ($ws | ForEach-Object { $_.BoundingRect.Y + $_.BoundingRect.Height } | Measure-Object -Maximum).Maximum
      $lines += [pscustomobject]@{ t = $ln.Text; x = [int]$x0; y = [int]$y0; h = [int]($y1 - $y0) }
    }
    $obj = [pscustomobject]@{ i = $i; name = $f.File.Name; key = $f.Key; app = $f.App; w = $bmp.PixelWidth; hgt = $bmp.PixelHeight; lines = $lines }
    $bmp.Dispose(); $stream.Dispose()
  } catch {
    $obj = [pscustomobject]@{ i = $i; name = $f.File.Name; key = $f.Key; app = $f.App; error = $_.Exception.Message; lines = @() }
  }
  $sw.WriteLine(($obj | ConvertTo-Json -Compress -Depth 5))
  $sw.Flush()
  $i++
}
$sw.Close()
"done $Start..$($i-1)"
