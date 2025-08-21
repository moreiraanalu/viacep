const input = document.querySelector ('.entrada') 
const btn = document.querySelector ('.btn')
const resposta = document.querySelector ('.resp')

btn.addEventListener('click', buscarCEP)
async function buscarCEP(){
    let cep = input.value
    let url = `https://viacep.com.br/ws/${cep}/json/`
   
    // Consultar a API
    let resp = await fetch(url)
    // Retirar a resposta de dentro da promise
    let end = await resp.json()

    resposta.innerHTML = ""

    console.log(end)

    let bairro = document.createElement('p')
    bairro.textContent = end.bairro
    resposta.appendChild(bairro)

    let cepp = document.createElement('p')
    cepp.textContent = end.cepp
    resposta.appendChild(cepp)
    
    let complemento = document.createElement('p')
    complemento.textContent = end.complemento
    resposta.appendChild(complemento)

    let ddd = document.createElement('p')
    ddd.classList.add('class1')
    ddd.textContent = end.ddd
    resposta.appendChild(ddd)

    let estado = document.createElement('p')
    estado.textContent = end.estado
    resposta.appendChild(estado)
 
    let gia = document.createElement('p')
    gia.textContent = end.gia
    resposta.appendChild(gia)
 
    let ibge = document.createElement('p')
    ibge.textContent = end.ibge
    resposta.appendChild(ibge)
 
    let localidade = document.createElement('p')
    localidade.textContent = end.localidade
    resposta.appendChild(localidade)

    let regiao = document.createElement('p')
    regiao.textContent = end.regiao
    resposta.appendChild(regiao)

    let logradouro = document.createElement('p')
    logradouro.textContent = end.logradouro
    resposta.appendChild(logradouro)

    let siafi = document.createElement('p')
    siafi.textContent = end.siafi
    resposta.appendChild(siafi)

    let uf = document.createElement('p')
    uf.textContent = end.uf
    resposta.appendChild(uf)

    let unidade = document.createElement('p')
    unidade.textContent = end.unidade
    resposta.appendChild(unidade)
   
}

