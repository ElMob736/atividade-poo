class Funcionario {
  constructor(nome, salarioBase) {
    this.nome = nome;
    this.salarioBase = salarioBase;
  }

  calcularSalario() {
    return this.salarioBase;
  }
}

class Desenvolvedor extends Funcionario {
  calcularSalario() {
    return this.salarioBase * 1.2; // bônus
  }
}

class Designer extends Funcionario {
  calcularSalario() {
    return this.salarioBase * 1.1;
  }
}