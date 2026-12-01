watch source="~/src/JYUHQ/TIL/":
  fswatch -o {{source}} | xargs -n1 -I{} just sync {{source}}

sync source="~/src/JYUHQ/TIL/":
  rsync -av --ignore-existing ./content/blog/ {{source}}/blog/
  rsync -av --delete --exclude=/index.md {{source}} ./content/
  npx prettier -w ./content/
  rsync -av --exclude=/index.md ./content/ {{source}}

dev:
  npx quartz build --serve
