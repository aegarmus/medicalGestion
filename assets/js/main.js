/* 
Citad Médicas -> Medico, que ve pacientes y cada paciente tiene datos personales, un id, y un apoderado




    Medico se loguea, puede ver a sus pacientes asignados y cada paciente tiene un apoderado

*/

import { Apoderado } from './src/models/Apoderado.js';
import { Medico } from './src/models/Medico.js'
import { Paciente } from './src/models/Paciente.js';
import { AppManager } from './src/utils/AppManager.js';
import { Auth } from './src/utils/Auth.js';

let medicoActual = null

const usuario = document.querySelector("#usuario");
const password = document.querySelector("#password");
const loginForm = document.querySelector("#loginForm")

const formularioPaciente = document.querySelector("#addPatientForm");

const buscadorPaciente = document.querySelector("#searchPatient");

console.log(window.bootstrap)

const medico = new Medico('Alfredo', 'gonzalez', '123456789')


const paciente1 = new Paciente('Alan', 'García', '1993-09-25', 'tuberculosis')
const paciente2 = new Paciente('Juanito', 'Adasme', '1993-09-23', 'hepatitis')

const apoderado1 = new Apoderado('Manuel', 'Santos', '+56912345678', 'manuel@gmail.com', 'Padre')
const apoderado2 = new Apoderado('Elvita', 'Zurita', '+56912345678', 'elva@gmail.com', 'Madre')

paciente1.agregarApoderado(apoderado1)
paciente2.agregarApoderado(apoderado2)

medico.agregarPaciente(paciente1)
medico.agregarPaciente(paciente2)

console.log(medico.usuario)

Auth.registrarMedico(medico)

loginForm.addEventListener('submit', (event) => {
    event.preventDefault()
    medicoActual = Auth.procesarLogin(usuario.value, password.value)
})

formularioPaciente.addEventListener('submit', (event) => {
    event.preventDefault()
    console.log(medicoActual)
    AppManager.agregarPaciente(medicoActual)
})

buscadorPaciente.addEventListener('input', () => {
    const criterio = buscadorPaciente.value
    AppManager.buscarPaciente(medicoActual, criterio)
})