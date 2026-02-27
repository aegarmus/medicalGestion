import { Componentes } from "../components/cardPacientes.js"

export class Render {
    static mostrarDashboard(medicoActual) {
        const loginSection = document.querySelector('#loginSection')
        const dashboardSection = document.querySelector('#dashboardSection')
        const navbar = document.querySelector('#navbar')
        const welcomeText = document.querySelector('#welcomeText')
        const medicoInfo = document.querySelector('#medicoInfo')

        loginSection.style.display = 'none'
        dashboardSection.style.display = 'block'
        navbar.style.display = 'block'
        welcomeText.textContent = `Bienvenido Dr. ${medicoActual.nombreCompleto}`
        medicoInfo.textContent = `Dr. ${medicoActual.nombreCompleto} - usuario: ${medicoActual.usuario}`
    }

    static mostrarPacientes(medicoActual) {
        if (!medicoActual) return

        const pacientes = medicoActual.pacientes
        const listaPacientes = document.querySelector('#patientList')

        const htmlCard = pacientes.map(paciente => Componentes.crearTarjetaPaciente(paciente)).join('')

        listaPacientes.innerHTML= htmlCard
    }
}