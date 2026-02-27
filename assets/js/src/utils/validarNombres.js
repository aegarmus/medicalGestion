import { Normalizer } from "./normalizer.js"


export class Validator {
    // Los métodos estaticos son métodos que solo puedo llamar desde la misma clase

    static nombre(nombre, regex, error) {

        if (!regex.test(nombre)) {
            throw new Error(error || 'Nombre invalido')
        }

        return Normalizer.nombre(nombre)
    }
}