$git = "C:\Program Files\Git\cmd\git.exe"
if (Test-Path .git) { Remove-Item -Recurse -Force .git }
& $git init
& $git config user.name "albay1905"
& $git config user.email "erbaysahin@gmail.com"
& $git remote add origin https://github.com/albay1905/furntr.git
& $git checkout -b main
& $git add .
& $git commit -m "Initial commit for Furntr / Setup Migration"
& $git push -u origin main --force
