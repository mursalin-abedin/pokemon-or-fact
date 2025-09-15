function hiThere(){
    console.log('hi there!');
    let num = 5 + 6 + '6';
    console.log(num);
    console.log(typeof(num));
    return 5;
}

function checkValue(val){
    console.log(val);
    console.log(typeof(val));
    let num = Number(val);
    console.log('after converting to number: ' + typeof(num));
    console.log(num);
    let numParse = parseInt(val);
    console.log('after converting with parseInt: ' + typeof(numParse));
    console.log(numParse);

}

function checkArray(){
    let arr = [3, 4, 'b',
    {
        name: 'bob',
        age: 42
    }
];
console.log(arr);
let sum = arr.reduce((num, total) => {
    return num + total;
});
console.log(sum);
}

function letVsVar(){
    console.log(a);
    var a = 10;

    console.log(b);
    let b = 10;
}

function letVsVar2(){
    var a = 10;
    console.log(a);
    {
        var a = 20; // ignores the redeclaration - a = 20;
        console.log(a);
    }
    console.log(a);

    let b = 100;
    console.log(b);
    {
        let b = 200; // creates a new variable named b
        console.log(b);
    }
    console.log(b);
}

document.addEventListener('DOMContentLoaded', () => {
    // have to have btns loaded in DOM before adding Event listeners
    const pokeBtn = document.getElementById('pokeBtn');
    pokeBtn.addEventListener('click', displayPokemon);

    document.querySelector('#factBtn')
    .addEventListener('click', displayFact);    
})

function displayPokemon() {
    // fetch syntax, fetch, then promise
    fetch('https://pokeapi.co/api/v2/pokemon')
    // asynchronous communication, so send off request
    // get back a response
    .then((response) => {
       // console.log(response);
        // get back response, but need to convert to json
        return response.json();
    })
    .then((data) => {
        console.log(data);
        let pokeArr = data.results;
        const contents = document.getElementById('contents');
        pokeArr.forEach(element => {
            const para = document.createElement('p');
            para.textContent = `${element.name} - ${element.url}`;
            contents.appendChild(para);
        });
    })
}

async function displayFact() {
    const API = 'https://uselessfacts.jsph.pl/api/v2/facts/random?language=en';
    
    const response = await fetch(API);
   // console.log(response);
    const data = await response.json();
    console.log(data);
    const para = document.createElement('p');
    para.textContent = data.text;
    const contents = document.getElementById('contents');
    contents.insertAdjacentElement('beforebegin', para);
}
