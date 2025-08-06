const Calculatrice = require('./calculatrice.js');

describe("Calculatrice", () => {
  let calculatrice;

  beforeEach(() => {
    calculatrice = new Calculatrice();
  });

  test("should add two numbers correctly", () => {
    const result = calculatrice.add(2, 3);
    expect(result).toBe(5);
  });
  test('should subtract two numbers correctly', () => { 
    const result = calculatrice.subtract(5, 3);
    expect(result).toBe(2);
  }); 
  test('should handle negative results', () => {
    const result = calculatrice.subtract(3, 5);
    expect(result).toBe(-2);
  });
  test('should multiply two numbers results', () => {
    const result = calculatrice.multiply(2, 3);
    expect(result).toBe(6);
  });
  test('should throw error when dividing by zero', () => {
    expect(() => calculatrice.divide(5, 0)).toThrow('Division by zero is not allowed');
  });
});