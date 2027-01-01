$ErrorActionPreference='Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
$files=@('.gitignore','.env.example','AGENTS.md','ANIMATION_GUIDE.md','README.md','CLOUD-START.md','build.mjs','frame-qa.mjs','frame-qa.test.mjs','gemini-tts.mjs','assets/3d-people.json','assets/people-8.json','assets/dig-shorts.zip')
foreach($n in 'SKILL.md','engine.txt','example-shot.txt','LICENSES.txt'){$files+=".agents/skills/dig-shorts/$n"}
foreach($n in 'README.md','build.mjs','cast.mjs','tailor.mjs','fabric.mjs','playback.mjs','catalog.mjs','catalog.json','CATALOG.md','components.js','components.jpg','showcase.js','showcase.html','styles.json','motion.json','poses.jpg','characters.jpg','hem.js','check.mjs','example.js','package.ps1'){$files+="kit/$n"}
$zipPath=Join-Path ([Environment]::GetFolderPath('DesktopDirectory')) 'Animation-Cloud-Reusable-8Cast.zip'
if(Test-Path -LiteralPath $zipPath){throw 'An updated archive already exists. Choose a new version.'}
foreach($n in $files){
 if(!(Test-Path -LiteralPath $n -PathType Leaf) -or $n -match '(^|/)\.env(?!\.example$)|\.mp4$|profile|cache|\.\./'){throw $n}
 if($n -match '\.(mjs|js|md|html|txt|json|ps1)$' -and (Select-String -LiteralPath $n -Pattern '(?<![A-Za-z0-9_+/])AIza[\w-]{35}(?![A-Za-z0-9_+/])|-----BEGIN (RSA |EC )?PRIVATE KEY|GEMINI_API_KEY\s*=\s*[A-Za-z0-9_-]{8,}' -Quiet)){throw "Secret check failed for $n"}
}
if((Get-Content -LiteralPath .env.example -Raw).Trim() -ne 'GEMINI_API_KEY='){throw 'Secret template is not blank'}
if($files -match '^(outputs|voice)/'){throw 'Video files not allowed'}
$z=[IO.Compression.ZipFile]::Open($zipPath,[IO.Compression.ZipArchiveMode]::Create)
$portableReadme=[Text.Encoding]::UTF8.GetBytes(((Get-Content -Raw -LiteralPath README.md) -split '## Local deliveries')[0])
try{foreach($n in $files){
if($n -eq 'README.md'){
 $entry=$z.CreateEntry($n);$s=$entry.Open();try{$s.Write($portableReadme,0,$portableReadme.Length)}finally{$s.Dispose()};continue
}
[IO.Compression.ZipFileExtensions]::CreateEntryFromFile($z,(Resolve-Path -LiteralPath $n).Path,$n,[IO.Compression.CompressionLevel]::Fastest)|Out-Null}}finally{$z.Dispose()}
$z=[IO.Compression.ZipFile]::OpenRead($zipPath)
try{
 if($z.Entries.Count -ne $files.Count){throw 'Entry count mismatch'}
 foreach($e in $z.Entries){
  if($e.FullName -cnotin $files){throw 'Unexpected file'}
  $stream=$e.Open()
  try{$actual=(Get-FileHash -InputStream $stream).Hash}finally{$stream.Dispose()}
  if($e.FullName -eq 'README.md'){$expected=[Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($portableReadme))}else{$expected=(Get-FileHash -LiteralPath $e.FullName).Hash}
  if($actual -ne $expected){throw $e.FullName}
 }
 Write-Output "Verified $($files.Count) entries by SHA256"
}finally{$z.Dispose()}
Get-Item -LiteralPath $zipPath | Select-Object FullName,Length


