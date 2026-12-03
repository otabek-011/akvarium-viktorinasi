import { readFileSync, writeFileSync } from 'node:fs'
const html = readFileSync('dist/index.html', 'utf8')
const standalone = html.replace(/<script[^>]+src="([^"]+)"[^>]*><\/script>/g, (_,src) => '<script type="module">' + readFileSync('dist/'+src,'utf8').replace(/<\/script/gi,'<\\/script') + '</script>').replace(/<link[^>]+href="([^"]+\.css)"[^>]*>/g, (_,src) => '<style>' + readFileSync('dist/'+src,'utf8') + '</style>')
writeFileSync('dist/oyin.html', standalone)
