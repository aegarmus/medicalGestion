import { Normalizer } from "./normalizer.js"


export class Validator {
    // Los métodos estaticos son métodos que solo puedo llamar desde la misma clase

    static nombre(nombre, regex, error) {

        if (!regex.test(nombre)) {
            throw new Error(error || 'Nombre invalido')
        }

        return Normalizer.nombre(nombre)
    }

    static email(email, regex, error) {
        if(!regex.test(email)) {
            throw new Error(error || 'email invalido')
        }

        return Normalizer.lowerCase(email)
    }

    static telefono(telefono, regex, error) {
        if(!regex.test(telefono)) {
            throw new Error(error || 'telefono inválido')
        }

        return telefono
    }
}