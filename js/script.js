//variáveis globais
let itemArrastado = null;
let contadorListas = 1;
let contadorItens = 1;

document.getElementById("botaoNovaLista").addEventListener("click", criarLista); //botao de criar a lista

//função criar lista
function criarLista() {
    const lista = document.createElement("div");
    lista.className = "lista";

    //parte do botão de criar itens da lista
    const botao = document.createElement("button");
    botao.textContent = "Adicionar item";
    botao.addEventListener("click", () => criarItem(area));

    const area = document.createElement("div");
    area.className = "area-itens";

    //permitir mover itens dentro da lista
    area.addEventListener("dragover", (e) => {
        e.preventDefault();

        const afterElement = getPosicao(area, e.clientY);
        const placeholder = document.querySelector(".placeholder");

        if (!placeholder) return;

        if (afterElement == null) {
            area.appendChild(placeholder);
        } else {
            area.insertBefore(placeholder, afterElement);
        }
    });

    area.addEventListener("drop", () => {
        const placeholder = document.querySelector(".placeholder");

        if (placeholder && itemArrastado) {
            area.insertBefore(itemArrastado, placeholder);
            placeholder.remove();
        }
    });

    lista.appendChild(botao);
    lista.appendChild(area);

    document.getElementById("container").appendChild(lista);
}

function criarItem(area) {
    const item = document.createElement("div");
    item.className = "item";

    //contador de itens adicionados
    item.textContent = "Item " + contadorItens++;
    item.draggable = true;

    item.addEventListener("dragstart", () => {
        itemArrastado = item;
        item.classList.add("dragging");

        const placeholder = document.createElement("div");
        placeholder.className = "placeholder";

        item.parentNode.insertBefore(placeholder, item.nextSibling);
    });

    item.addEventListener("dragend", () => {
        item.classList.remove("dragging");
        document.querySelectorAll(".placeholder").forEach(p => p.remove());
    });

    area.appendChild(item);
}

function getPosicao(container, y) {
    const elementos = [...container.querySelectorAll(".item:not(.dragging)")];

    return elementos.find(el => {
        const box = el.getBoundingClientRect();
        return y < box.top + box.height / 2;
    });
}