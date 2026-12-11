const importacaoSomar = require("../../models/calculadora.js");

// import { somar as importacaoSomar } from "../../models/calculadora.js";

test("adds 1 + 2 to equal 3", () => {
  expect(importacaoSomar.somar(1, 2)).toBe(3);
});

/* 
  Estou trabalhando com testes agora, dificuldade nos padrões de uso do Ecmascript. 
  Não sei qual o padrão que estou utilizando, aparentemente é o Node Modules, preciso 
  investigar melhor qual padrão estou utilizando

  [ ] - Investigar porque o teste test não está funcionando `npm run test`
*/
