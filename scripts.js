import { adicionarItem } from "./javascript-do-projeto/adicionarItem.js";
import { verificarListaComprados } from "./javascript-do-projeto/verificarListaComprados.js";

const botaoSalvarItem = document.getElementById("adicionar-item");
botaoSalvarItem.addEventListener("click", adicionarItem);

const listaComprados = document.getElementById("lista-comprados");
verificarListaComprados(listaComprados);