//Las clases que no instancian objetos, osea que no crean objetos, se les denomina clases abstractas

import { Render } from "../render/Render.js"


export class Auth { // ESTA CLASE NO CREA OBJETOS! -> Sirve para darle identidad a los procesos
    static medicos = []
    static medicoActual = null

    static procesarLogin(usuario, password) {
        const medico = Auth.medicos.find(medico => medico.verificarCredenciales(usuario, password))

        if(medico) {
            Auth.medicoActual = medico
            alert(`Dr. ${medico.nombreCompleto} logueado con éxito`)
            Render.mostrarDashboard(Auth.medicoActual)
            Render.mostrarPacientes(Auth.medicoActual.pacientes)

            return Auth.medicoActual
        } else {
            alert('Error al loguear al medico')
        }
    }

    static registrarMedico(nuevoMedico) {
        const existemedico = Auth.medicos.some(
            (medico) => medico.id === nuevoMedico.id,
        );

        if (existemedico) {
          throw new Error("El medico ya esta registrado en el sistema");
        }

        Auth.medicos.push(nuevoMedico);
    }

    static mostrarMedicos() {
        return Auth.medicos
    }
}