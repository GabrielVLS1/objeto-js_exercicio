
class InstrumentoMusical {
    constructor(familia, material) {
        if (this.constructor === InstrumentoMusical) {
            throw new Error("Não é possível instanciar a classe abstrata InstrumentoMusical diretamente.");
        }
        
        this.familia = familia; 
        this.material = material; 
    }

    afinar() {
        console.log(`Afinando o instrumento da família ${this.familia}...`);
    }

    tocar() {
        throw new Error("O método 'tocar()' deve ser implementado pela classe filha.");
    }
}


class Guitarra extends InstrumentoMusical {
    constructor(material, numeroCordas, tipo) {
        super('Cordas', material);

        this.numeroCordas = numeroCordas;
        this.tipo = tipo;
    }

    tocar() {
        console.log(`*Tocando um solo de guitarra ${this.tipo} na guitarra de ${this.numeroCordas} cordas!*`);
    }

    usarAlavanca() {
        if (this.tipo === 'Elétrica') {
            console.log('Usando a alavanca para um vibrato!');
        } else {
            console.log('Esta guitarra não tem alavanca.');
        }
    }
}


class Saxofone extends InstrumentoMusical {
    constructor(material, tipo) {
        super('Sopro', material);

        this.tipo = tipo; 
    }

    tocar() {
        console.log(`*Tocando uma melodia suave no saxofone ${this.tipo} feito de ${this.material}.*`);
    }
}


const guitarraFender = new Guitarra('Madeira', 6, 'Elétrica');
const saxofoneSelmer = new Saxofone('Metal', 'Tenor');
const violaoTaylor = new Guitarra('Madeira', 6, 'Acústica');


console.log('--- Guitarra Fender ---');
console.log(guitarraFender); 
guitarraFender.afinar();    
guitarraFender.tocar();     
guitarraFender.usarAlavanca(); 

console.log('\n--- Saxofone Selmer ---');
console.log(saxofoneSelmer);
saxofoneSelmer.afinar();    
saxofoneSelmer.tocar();    

console.log('\n--- Violão Taylor ---');
violaoTaylor.afinar();
violaoTaylor.tocar();
violaoTaylor.usarAlavanca();

try {
    const instrumentoGenerico = new InstrumentoMusical('Indefinida', 'Indefinido');
} catch (error) {
    console.log('\n--- Tentativa de Erro ---');
    console.error(error.message);
}