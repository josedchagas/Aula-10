

export const listaInventario = async (request, response) => {
    //Gerar a pagina
    response.setHeader('Content-Type', 'text/html')
    response.writeHead(200)
    response.end(replaced)
}

export const adicionarItem = (request, response) => {
    let data = ''
    request.on('data', (chunk) => data += chunk.toString())
    request.on('end', async () => {
        const iDt = new URLSearchParams(data)

        //Processar o novo item

        response.writeHead(302, { 'location': '/inventario' })
        response.end()
    })
}

export const servirCss = (request, response) => {
    const arquivo = await fs.readFile('.' + url)
    response.setHeader('X-Content-Type-Options', 'nosniff')
    response.setHeader('Content-Type', 'text/css')
    response.writeHead(200)
    response.end(arquivo)
}
