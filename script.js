function typeWriter(text){

let i = 0
let speed = 40
let result = document.getElementById("result")
result.innerHTML = ""

function typing(){
if(i < text.length){
result.innerHTML += text.charAt(i)
i++
setTimeout(typing, speed)
}
}

typing()
}

function check(){

let a = document.getElementById("q1").value
let b = document.getElementById("q2").value
let c = document.getElementById("q3").value

if(a=="0" && b=="14" && c=="21"){

let binary =
"01001000 01011000 01000011 01000010 01000010 01001110 01001101 01001100 01001100 01001111 01010001 01010100 01010010 01010011"

typeWriter("Kode rahasia ditemukan:\n\n" + binary)

}
else{
document.getElementById("result").innerHTML = "Masih ada yang salah."
}

}