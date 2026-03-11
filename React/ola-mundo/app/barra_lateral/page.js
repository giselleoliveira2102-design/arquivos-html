export default function Barra_lateral() {
    return (
        <div>

            <div class="offcanvas offcanvas-start show" tabindex="-1" id="offcanvas" aria-labelledby="offcanvasLabel">
                <div class="offcanvas-header">
                    <h5 class="offcanvas-title" id="offcanvasLabel">Trampo SC</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
                </div>
                <div class="offcanvas-body">
                    <hr />

                    <div class="text">
                        <img src="http://placehold.co/50" />
                        <br/><br/>
                        <h1>João da Silva</h1>
                        <hr/>
                    </div>
                    
                    <div class="list-group list-group-flush">
                        <a href="#" class="list-group-item list-group-item-action" aria-current="true">🏚  Inicio</a>
                        <a href="#" class="list-group-item list-group-item-action ">🌟Banco de Talentos</a>
                        <a href="#" class="list-group-item list-group-item-action">📝Minhas Candidaturas</a>
                        <a href="#" class="list-group-item list-group-item-action">🖊Editar Perfil</a>
                        <a href="#" class="list-group-item list-group-item-action">⚙Configurações</a>
                        <a href="#" class="list-group-item list-group-item-action">❔ Ajuda</a>
                    </div>

                    <div class="text menuLateralPerfil">

                        <div class="btn-group dropend">
                            <button class="btn dropdown-toggle" data-bs-toggle="dropdown">Sair</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>



    );
}
