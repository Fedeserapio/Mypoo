// Clase base Vehiculo
class Vehiculo {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }

    mostrarInfo() {
        console.log(`Vehículo marca ${this.marca}, modelo ${this.modelo}, año ${this.año}`);
    }
}

// Subclase Auto
class Auto extends Vehiculo {
    constructor(marca, modelo, año, puertas) {
        super(marca, modelo, año);
        this.puertas = puertas;
    }

    mostrarInfo() {
        console.log(`Vehículo marca ${this.marca}, modelo ${this.modelo}, año ${this.año}, puertas ${this.puertas}`);
    }

    presentarse() {
        console.log(`Hola, tengo un Auto marca ${this.marca}, modelo ${this.modelo}, año ${this.año} y ${this.puertas} puertas.`);
    }
}

// Subclase Moto
class Moto extends Vehiculo {
    constructor(marca, modelo, año, cilindrada) {
        super(marca, modelo, año);
        this.cilindrada = cilindrada;
    }

    mostrarInfo() {
        super.mostrarInfo(); // reutiliza el método de Vehiculo
        console.log(`Cilindrada: ${this.cilindrada} cc`);
    }

    presentarse() {
        console.log(`Hola, tengo una Moto marca ${this.marca}, modelo ${this.modelo}, año ${this.año} y ${this.cilindrada} cc de cilindrada.`);
    }
}

// Ejemplos de uso
const auto1 = new Auto("Toyota", "Corolla", 2023, 4);
auto1.mostrarInfo();     // Vehículo marca Toyota, modelo Corolla, año 2023, puertas 4
auto1.presentarse();     // Hola, tengo un Auto marca Toyota, modelo Corolla, año 2023 y 4 puertas.

const moto1 = new Moto("Honda", "CB500", 2022, 500);
moto1.mostrarInfo();     // Vehículo marca Honda, modelo CB500, año 2022 / Cilindrada: 500 cc
moto1.presentarse();     // Hola, tengo una Moto marca Honda, modelo CB500, año 2022 y 500 cc de cilindrada.
