
export class Componentes {
    static crearTarjetaPaciente (paciente) {
        return `
            <div class="card mb-3">
                <div class="card-body">
                    <div class="row align-items-center">
                        <div class="col-md-8">
                            <div class="row">
                                <div class="col-md-6">
                                    <h6 class="card-title mb-1">
                                        <i class="bi bi-person-fill text-primary"></i>
                                        ${paciente.nombreCompleto}
                                    </h6>
                                    <p class="text-muted small mb-1">
                                        <i class="bi bi-calendar"></i>
                                        ${paciente.fechaNacimiento} ${paciente.edad} años
                                    </p>
                                    <p class="text-muted small mb-1">
                                        <i class="bi bi-clipboard-pulse"></i>
                                        ${paciente.diagnostico}
                                    </p>
                                </div>
                                <div class="col-md-6">
                                    <h6 class="card-title mb-1">
                                        <i class="bi bi-person-check"></i>
                                        Apoderado
                                    </h6>
                                    <p class="text-muted small mb-1">

                                        ${paciente.apoderado.nombreCompleto} - ${paciente.apoderado.parentesco}
                                    </p>
                                    <p class="text-muted small mb-1">
                                        <i class="bi bi-telephone"></i>
                                        ${paciente.apoderado.telefono}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-4 text-end">
                            <span class="badge bg-danger">
                                <i class="bi bi-check-cicle"></i>
                                alta
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
}