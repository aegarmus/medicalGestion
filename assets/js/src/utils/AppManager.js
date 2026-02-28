import { Apoderado } from "../models/Apoderado.js"
import { Paciente } from "../models/Paciente.js"
import { Render } from "../render/Render.js"


export class AppManager {

    static agregarPaciente(medicoActual) {
        const inputNombrePaciente = document.querySelector('#patientNombre')
        const inputApellidoPaciente = document.querySelector('#patientApellido')
        const inputNacimientoPaciente = document.querySelector('#patientFechaNacimiento')
        const inputDiagnostico = document.querySelector('#patientDiagnostico')
        
        const inputNombreApoderado   = document.querySelector('#apoderadoNombre')
        const inputApellidoApoderado = document.querySelector('#apoderadoApellido')
        const inputEmailApoderado = document.querySelector('#apoderadoEmail')
        const inputTelefonoApoderado = document.querySelector('#apoderadoTelefono')
        const inputParentesco = document.querySelector('#apoderadoParentesco')

        const paciente = new Paciente(
            inputNombrePaciente.value,
            inputApellidoPaciente.value,
            inputNacimientoPaciente.value,
            inputDiagnostico.value
        )

        const apoderado = new Apoderado(
            inputNombreApoderado.value,
            inputApellidoApoderado.value,
            inputTelefonoApoderado.value,
            inputEmailApoderado.value,
            inputParentesco.value
        )

        paciente.agregarApoderado(apoderado)
        medicoActual.agregarPaciente(paciente)

        Render.mostrarPacientes(medicoActual.pacientes)

        document.querySelector('#addPatientForm').reset()

        const modalPaciente = document.querySelector('addPatientModal')
        const modal = bootstrap.Modal.getInstance(modalPaciente) || new bootstrap.Modal(modalPaciente)
        modal.hide()
    }

    static buscarPaciente(medicoActual, criterio) {
        if(!medicoActual) return

        const pacientes = medicoActual.buscarPaciente(criterio)
        Render.mostrarPacientes(pacientes)

    }
}