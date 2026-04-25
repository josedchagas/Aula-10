export const gerarPagina = async () => {
    const data = await fs.readFile('./inventario.json', 'utf-8')
    const inv = JSON.parse(data)

    const html = await fs.readFile('./template.html', 'utf-8')
    const rows = inv.map((item) => `<tr><td>${item.id}</td><td>${item.nome}</td><td>${item.categoria}</td><td>${item.quantidade}</td>`).join(``)
    const replaced = html.replace('{{TABELA}}', rows)
    return replaced
}

export const processarNovoItem = async (iDt) => {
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
}