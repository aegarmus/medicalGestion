
/* Paciente: 
    id: UUID
    nombre: string
    apellido: string
    diagnostico: string
    fecha-nacimiento -> string -> Date YYYY-MM-DD
    Apoderado: objeto Apoderado
    isAlta: boolean

 */

import { REGEX_NAME } from "../utils/constants.js"
import { Validator } from "../utils/validador.js"
import { Apoderado } from "./Apoderado.js"

export class Paciente {
    #id
    #nombre
    #apellido
    #diagnostico
    #fechaNacimiento
    #apoderado = null
    #isAlta = false

    constructor(nombre, apellido, fechaNacimiento, diagnostico) {
        this.#id = crypto.randomUUID()
        this.#nombre = Validator.nombre(nombre, REGEX_NAME, 'Nombre paciente no valido')
        this.#apellido = Validator.nombre(apellido, REGEX_NAME, 'Apellido paciente no valido')
        this.#fechaNacimiento = fechaNacimiento
        this.#diagnostico = diagnostico
        this.#isAlta = false
    }

    //getters

    get id() {
        return `${this.#id}`
    }

    get nombreCompleto() {
        return `${this.#nombre} ${this.#apellido}`
    }

    get nombre() {
        return this.#nombre
    }

    get apellido() {
        return this.#apellido
    }

    get fechaNacimiento() {
        return this.#fechaNacimiento
    }

    get edad() {
        const hoy = new Date()
        const nacimiento = new Date(this.#fechaNacimiento)
        let edad = hoy.getFullYear() - nacimiento.getFullYear()

        const diferenciaMes = hoy.getMonth() - nacimiento.getMonth()
        if(diferenciaMes < 0 || (diferenciaMes === 0 && hoy.getDate() < nacimiento.getDate())) {
            edad--
        }

        return edad
    }

    get diagnostico() {
        return this.#diagnostico
    }

    get apoderado() {
        return this.#apoderado
    }

    get isAlta() {
        return this.#isAlta
    }

    //Setters

    setNombre(newNombre) {
        const nombreValido = Validator.nombre(
            newNombre,
            REGEX_NAME,
            "Nombre paciente no valido",
        );
        this.#nombre = nombreValido
    }

    setApellido(newApellido) {
        const apellidoValido = Validator.apellido(
            newApellido,
            REGEX_NAME,
            "Apellido paciente no valido",
        );
        this.#apellido = apellidoValido
    }

    setFechaNacimiento(newFechaNacimiento) {
        this.#fechaNacimiento = newFechaNacimiento
    }

    actualizarDiagnostico(nuevoDiagnostico) {
        this.#diagnostico = nuevoDiagnostico
    }

    setIsAlta() {
        return !this.#isAlta
    }

    agregarApoderado(apoderado) {
        if(!(apoderado instanceof Apoderado)) {
            throw new Error('El apoderado debe ser una instancia válida')
        }

        this.#apoderado = apoderado
    }
}