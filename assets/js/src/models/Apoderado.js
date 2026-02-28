/* Apoderado: 
    id: UUID
    name: string
    apellido: string
    phone -> string
    mail -> string
    parentesco -> string

 */

import { REGEX_EMAIL, REGEX_NAME, REGEX_TELEFONO_CL } from "../utils/constants.js"
import { Validator } from "../utils/validador.js"

export class Apoderado {
    #id
    #nombre
    #apellido
    #telefono
    #email
    #parentesco

    constructor(nombre, apellido, telefono, email, parentesco) {
        this.#id = crypto.randomUUID
        this.#nombre = Validator.nombre(nombre, REGEX_NAME, 'nombre apoderao inválido')
        this.#apellido = Validator.nombre(apellido, REGEX_NAME, 'apellido apoderado inválido')
        this.#telefono = Validator.telefono(telefono, REGEX_TELEFONO_CL)
        this.#email = Validator.email(email, REGEX_EMAIL)
        this.#parentesco = parentesco
    }


    //getters
    get id() {
        return this.#id
    }

    get nombre() {
        return this.#nombre
    }

    get apellido() {
        return this.#apellido
    }

    get nombreCompleto() {
        return `${this.#nombre} ${this.#apellido}`
    }

    get telefono() {
        return this.#telefono
    }

    get email() {
        return this.#email
    }

    get parentesco() {
        return this.#parentesco
    }

    //Setters
    setNombre(nuevoNombre) {
        const nombreValido = Validator.nombre(nuevoNombre, REGEX_NAME, 'nombre apoderado inválido')
        this.#nombre = nombreValido
    }

    setApellido(nuevoApellido) {
        const apellidoValido = Validator.apellido(nuevoApellido, REGEX_NAME, 'apellido apoderado inválido')
        this.#apellido = apellidoValido
    }

    setEmail(nuevoEmail) {
        const emailValido = Validator.email(nuevoEmail, REGEX_EMAIL, 'Correo apoderado inválido')
        this.#email = emailValido
    }

    setTelefono(nuevoTelefono) {
        const telefonoValido = Validator.telefono(nuevoTelefono, REGEX_TELEFONO_CL)
        this.#telefono = telefonoValido
    }

    actualizarParentesco(nuevoParentesco) {
        this.#parentesco = nuevoParentesco
    }

    toFullObject() {
        return {
            id: this.#id,
            nombre: this.#nombre,
            apellido: this.#apellido,
            nombreCompleto: this.nombreCompleto,
            email: this.#email,
            telefono: this.#telefono,
            parentesco: this.#parentesco
        }
    }
}