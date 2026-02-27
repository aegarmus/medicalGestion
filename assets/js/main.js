/* 
Citad Médicas -> Medico, que ve pacientes y cada paciente tiene datos personales, un id, y un apoderado



Apoderado: 
    id: UUID
    name: string
    apellido: string
    fechaNacimiento: string -> Date YYYY-MM-DD
    phone -> string
    mail -> string
    parentezco -> string


    Medico se loguea, puede ver a sus pacientes asignados y cada paciente tiene un apoderado

*/

import { Medico } from './src/models/Medico.js'
import { Paciente } from './src/models/Paciente.js';
import { Auth } from './src/utils/Auth.js';

const usuario = document.querySelector("#usuario");
const password = document.querySelector("#password");
const loginForm = document.querySelector("#loginForm")



const medico = new Medico('Alfredo', 'gonzalez', '123456789')
const paciente1 = new Paciente('Alan', 'García', '1993-09-25', 'tuberculosis')
const paciente2 = new Paciente('Juanito', 'Adasme', '1993-09-23', 'hepatitis')

medico.agregarPaciente(paciente1)
medico.agregarPaciente(paciente2)

console.log(medico.usuario)
console.dir(medico.pacientes[0].edad)

Auth.registrarMedico(medico)

loginForm.addEventListener('submit', (event) => {
    event.preventDefault()
    Auth.procesarLogin(usuario.value, password.value)
})
