param(
  [Parameter(Mandatory = $true)][string]$SrcDir,   # folder with Screenshot_*.jpg
  [Parameter(Mandatory = $true)][string]$OutFile,  # resulting text collection
  [string]$Work = (Join-Path $PSScriptRoot 'work'),
  [int]$Jobs = 4,
  [switch]$SkipOcr                                 # reuse work/all.json from a previous run
)
# Full pipeline: OCR in parallel -> merge -> segmentation and grouping -> text file.
$ErrorActionPreference = 'Stop'
New-Item -ItemType Directory -Force $Work | Out-Null
$env:OCR_WORK = (Resolve-Path $Work).Path

if (-not $SkipOcr) {
  Get-ChildItem -LiteralPath $Work -Filter 'ocr_*.jsonl' | Remove-Item
  $total = (Get-ChildItem -LiteralPath $SrcDir -File -Filter *.jpg).Count
  $chunk = [Math]::Ceiling($total / $Jobs)
  $ocr = Join-Path $PSScriptRoot 'ocr.ps1'
  $procs = 0..($Jobs - 1) | ForEach-Object {
    $out = Join-Path $env:OCR_WORK "ocr_$_.jsonl"
    Start-Process powershell -WindowStyle Hidden -PassThru -ArgumentList @(
      '-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', "`"$ocr`"",
      '-SrcDir', "`"$SrcDir`"", '-OutFile', "`"$out`"", '-Start', ($_ * $chunk), '-Count', $chunk)
  }
  $procs | Wait-Process
  node (Join-Path $PSScriptRoot 'merge.js')
}
node (Join-Path $PSScriptRoot 'build.js') write $OutFile
