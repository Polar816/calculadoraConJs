const calculadora = {
    numero1: 0,
    numero2: 0,
    resultado: 0,

    setNum1(num1){
        this.numero1 = parseFloat(num1);
    },
    setNum2(num2){
        this.numero2 = parseFloat(num2);
    },
    getNum1(){
        return this.numero1;
    },
    getNum2(){
        return this.numero2;
    },

    sumar(){
        this.resultado = this.numero1 + this.numero2;
    },
    resta(){
        this.resultado = this.numero1 - this.numero2;
    },
    multiplicar(){
        this.resultado = this.numero1 * this.numero2;
    },
    dividir(){
        if(this.numero2 === 0){
            alert('error no se pueden dividir por 0')
        } else {
            this.resultado = this.numero1 / this.numero2;
        }
    },
    mostrarResultados(){        
        document.getElementById("resultado").innerText = 'resultado: ' + this.resultado;
        document.getElementById("resultado: ").innerText = 'resultado: ' + this.resultado;
    },

};

function calcular(){
    const num1 = document.getElementById("num1").value;
    const num2 = document.getElementById("num2").value;
    const operacion = document.getElementById("operacion").value;


    calculadora.setNum1(num1);
    calculadora.setNum2(num2);

    switch (operacion){
    case 'sumar':
        calculadora.sumar();
        calculadora.mostrarResultados();
        break;
    case 'restar':
        calculadora.resta();
        calculadora.mostrarResultados();
        break;
    case 'multiplicar':
        calculadora.multiplicar();
        calculadora.mostrarResultados();
        break;
    case 'dividir':
        calculadora.dividir();
        calculadora.mostrarResultados();
        break;
    default:
        alert('operacion invalida');
    }
        calculadora.resultado();
}