function stampaTuttiNumeri(N) {
    for (let i = 1; i <= N; i++) {
        // multiplo di 3
        let multiplo3 = (i % 3 == 0);
        // multiplo di 5
        let multiplo5 = (i % 5 == 0);
        // multiplo di 15
        if (multiplo3 && multiplo5) {
            console.log('fizzBuzz');

        }else if (multiplo3) {
            console.log('Fizz');

        }else if (multiplo5) {
            console.log('Buzz');

        }else{
            console.log(i);
        }
    }
}

let N = Number(prompt('Inserisci Numero'));
stampaTuttiNumeri(N);