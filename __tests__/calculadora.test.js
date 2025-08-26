import { somar, subtrair, multiplicar, dividir } from "../src/calculadora.js";

describe("Calculadora", () => {
    test("Deve somar dois números corretamente", () => {
        // AAA
        // Arrange (Preparar)
        const a = 2;
        const b = 3;

        //Act (Executar)
        const resultado = somar(a, b);

        //Assert (Verificar)
        expect(resultado).toBe(5);
    })

    // Subtrair
    test("Deve subtrair dois números corretamente", () => {
        // AAA
        // Arrange (Preparar)
        const a = 13;
        const b = 3;
    
        //Act (Executar)
        const resultado = subtrair(a, b);
    
        //Assert (Verificar)
        expect(resultado).toBe(10);
    })

    // Multiplicar
    test("Deve multiplicar dois números corretamente", () => {
        // AAA
        // Arrange (Preparar)
        const a = 3;
        const b = 5;
    
        //Act (Executar)
        const resultado = multiplicar(a, b);
    
        //Assert (Verificar)
        expect(resultado).toBe(15);
    })

    // Dividir
    test("Deve lançar erro ao dividir por zero", () => {
        // AAA
        // Arrange (Preparar)
        const a = 50;
        const b = 2;
    
        //Act (Executar)
        const resultado = dividir(a, b);
    
        //Assert (Verificar)
        expect(resultado).toBe(25);
    })

    // Dividir
    test("Deve lançar erro ao dividir por zero", () => {
        expect(() => {
            dividir(50, 0);
        }).toThrow("Não é possível dividir por zero");
    })
})
