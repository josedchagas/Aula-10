import http from 'node:http'
import fs from 'node:fs/promises'
import { readFile } from 'node:fs'

const server = http.createServer(async (request, response) => {
    const {method, url} = request

    if (url === '/inventario' && method === 'GET') {
        const data = await fs.readFile('./inventario.json', 'utf-8')
        const inv = JSON.parse(data)
        
        const html = await fs.readFile('./template.html', 'utf-8')
        const rows = inv.map((item) => `<tr><td>${item.id}</td><td>${item.nome}</td><td>${item.categoria}</td><td>${item.quantidade}</td>`).join(``)
        const replaced = html.replace('{{TABELA}}', rows)

        response.setHeader('Content-Type', 'text/html')
        response.writeHead(200)
        response.end(replaced)
    } else if (url === '/add' && method === 'POST') {
        let data = ''
        request.on('data', (chunk) => data += chunk.toString())
        request.on('end', async () => {
            const iDt = new URLSearchParams(data)

            const nIn = iDt.get('nome')
            const nIc = iDt.get('categoria')
            const nIq = iDt.get('quantidade')

            const nI = {
                id: Date.now(),
                nome: nIn,
                categoria: nIc,
                quantidade: nIq
            }

            const dat = await fs.readFile('./inventario.json', 'utf-8')
            const inv = JSON.parse(dat)
            inv.push(nI)

            await fs.writeFile('./inventario.json', JSON.stringify(inv))

            response.writeHead(302, {'location': '/inventario'})
            response.end()
        })
    }else if(url.endsWith('.css')){
        const arquivo = await fs.readFile('.' + url)
        response.setHeader('X-Content-Type-Options', 'nosniff')
        response.setHeader('Content-Type', 'text/css')
        response.writeHead(200)
        response.end(arquivo)
    } 
})

server.listen(8080)