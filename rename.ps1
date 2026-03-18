$excludeDirs = @('.git','node_modules','dist')
$extensions = @('.js','.jsx','.html','.md','.yml','.env','.txt','.sql','.sh','.bat','.ts','.json','.cjs','.mjs','.ts')

# 1. Replace text in files
Get-ChildItem -Path . -Recurse -File | Where-Object { 
  $exclude = $false
  foreach ($dir in $excludeDirs) { if ($_.FullName -match "\\$dir\\") { $exclude = $true; break } }
  if ($exclude) { return $false }
  if ($extensions -contains $_.Extension -or $_.Name -like '.env*' -or $_.Name -eq 'Dockerfile') { return $true }
  return $false
} | ForEach-Object {
  $content = Get-Content $_.FullName -Raw
  if ($null -ne $content -and ($content -match 'Haberfoni' -or $content -match 'haberfoni')) {
    $newContent = $content -replace 'Haberfoni','Furntr' -replace 'haberfoni','furntr'
    [System.IO.File]::WriteAllText($_.FullName, $newContent, [System.Text.Encoding]::UTF8)
    Write-Host "Updated $($_.FullName)"
  }
}

# 2. Rename files/folders containing haberfoni
$items = Get-ChildItem -Path . -Recurse | Where-Object {
  $exclude = $false
  foreach ($dir in $excludeDirs) { if ($_.FullName -match "\\$dir\\") { $exclude = $true; break } }
  if ($exclude) { return $false }
  return $_.Name -match 'haberfoni' -or $_.Name -match 'Haberfoni'
} | Sort-Object -Property @{Expression={$_.FullName.Length}; Descending=$true}

foreach ($item in $items) {
  $newName = $item.Name -replace 'Haberfoni','Furntr' -replace 'haberfoni','furntr'
  Rename-Item -Path $item.FullName -NewName $newName
  Write-Host "Renamed $($item.FullName) to $newName"
}

Write-Host "PowerShell rename complete."
