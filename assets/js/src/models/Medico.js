/*
Medico: 
    id: UUID
    nombre: string
    apellido: string
    usuario -> compuesto entre nombre y apellido automatico -> string -> ag32659
    password string
    pacientes [ objetos Paciente ]
*/

import { REGEX_NAME } from "../utils/constants.js"
import { Validator } from "../utils/validador.js"

export class Medico {
    #id
    #nombre
    #apellido
    #usuario
    #password
    #pacientes = []

    constructor(nombre, apellido, password) {
        this.#id = crypto.randomUUID()
        this.#nombre = Validator.nombre(nombre, REGEX_NAME, 'campo nombre invalido')
        this.#apellido = Validator.nombre(apellido, REGEX_NAME, 'campo apellido invalido')
        this.#password = password //Esto debe ser encriptado -> Lo veremos más adelante
        this.#usuario = this.#generarUsuario()

    }

    #generarUsuario() {
        const inicialNombre = this.#nombre.charAt(0).toLowerCase();
        const inicialApellido = this.#apellido.charAt(0).toLowerCase();
        const numeroRandom = Math.floor(Math.random() * 90000) + 10000 // 10000 - 999999

        return `${inicialNombre}${inicialApellido}${numeroRandom}`
    }

    get id() {
        return `${this.#id}`
    }

    get nombreCompleto() {
        return `${this.#nombre} ${this.#apellido}`
    }

    get nombre() {
        return `${this.#nombre}`
    }

    get apellido() {
        return `${this.#apellido}`
    }

    get password() {
        return `${this.#password}`
    }

    get pacientes() {
        return [...this.#pacientes]
    }

    get usuario() {
        return this.#usuario
    }

    // Setter
    setNombre(newNombre) {
        const nombreValido = Validator.nombre(newNombre)
        this.#nombre = nombreValido
    }

    setApellido(newApellido) {
        const apellidoValido = Validator.apellido(newApellido)
        this.#apellido = apellidoValido
    }

    setPassword(newPassword) {
        this.#password = newPassword
    }

    agregarPaciente(nuevoPaciente) {
        //verificamos que el paciente exista o no
        const existePaciente = this.#pacientes.some(paciente => paciente.id === nuevoPaciente.id)

        if(existePaciente) {
            throw new Error('El paciente ya esta registrado a este médico')
        }

        this.#pacientes.push(nuevoPaciente)
    }

    //Buscador de pacientes por nombre
    buscarPaciente(nombre) {
        if(!nombre || nombre.trim() === '') {
            return this.pacientes
        }

        const nombreBuscado = nombre.toLowerCase()

        return this.#pacientes.filter(paciente => paciente.nombreCompleto.toLowerCase().includes(nombreBuscado))
    }

    cantidadPacientes() {
        return this.#pacientes.length
    }

    /**
     * Verifica las credenciales de usuario y password de un medico
     * @param {string} usuario - Usuario a verificar en formato string
     * @param {string} password - Contraseña a verificar en formato string
     * @returns {boolean} - devuelve un booleano en caso de que las credenciales sean correctas o no
     * */ 
    verificarCredenciales(usuario, password) {
        return this.usuario === usuario && this.password === password
    }

    toFullObject() {
        return {
            id: this.#id,
            nombre: this.#nombre,
            apellido: this.#apellido,
            password: this.#password,
            usuario: this.#usuario,
            pacientes: this.#pacientes
        }
    }

    getInfo() {
        return {
            id: this.#id,
            nombre: this.#nombre,
            apellido: this.#apellido,
            usuario: this.#usuario,
            nombreCompleto: this.nombreCompleto,
            cantidadPacientes: this.cantidadPacientes()
        }
    }
}