import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar animal duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Zero,Zero');
    expect(resultado.erro).toBe('Animal Duplicado');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve rejeitar brinquedo duplicado', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO,CAIXA', 'RATO,BOLA', 'Zero,Rex');
    expect(resultado.erro).toBe('Brinquedo Duplicado');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Loco precisa ter companhia', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,SKATE,BOLA', 'NOVELO,RATO,LASER', 'Rex,Loco')

    expect(resultado.lista[0]).toBe('Loco - pessoa 1')
    expect(resultado.lista[1]).toBe('Rex - pessoa 1')
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  })

  test('Gatos não dividem seus brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('RATO,BOLA,LASER', 'SKATE, RATO', 'Mimi,Zero')

    expect(resultado.lista[0]).toBe('Mimi - pessoa 1')
    expect(resultado.lista[1]).toBe('Zero - abrigo')
    expect(resultado.lista.length).toBe(2);
    expect(resultado.erro).toBeFalsy();
  })
});
