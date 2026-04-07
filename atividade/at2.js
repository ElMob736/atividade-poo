class Usuario {
    constructor(nome, senha) {
      this.nome = nome;
      this.senha = senha;
    }
  
    login(senhaInformada) {
      return this.senha === senhaInformada;
    }
  }