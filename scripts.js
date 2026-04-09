function generateNumber(){

    const min  = Math.ceil(document.querySelector(".numero1").value)
    const max = Math.floor(document.querySelector(".numero2").value)

    const resultado = Math.floor(Math.random() * (max - min +1)) + min;
    alert(resultado)

}
/* Math -> Matemática
 -pow (2,2) / potência / 2² = 4
 -sqrt (25,2) / raiz /.
 -PI
 ceil / teto -> arrendondar para cima
 -floot / chão -> arredondar para baixo

 - random () / número aleatório entre 0 e 1
*/


const resul =Math.pow(2,5)
console.log(resul)

const raiz = Math.sqrt(25,9)
console.log(raiz)

const pi = Math.PI
console.log(pi)

const teto = Math.ceil(3.18)
console.log(teto)

const aleatorio = Math.random()
console.log(aleatorio)



