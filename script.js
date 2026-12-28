document.addEventListener("DOMContentLoaded", function() {

    // Função para abrir uma seção

    function abrirSecao(secao) {

        document.getElementById("inicio").hidden = true;
        document.getElementById("atividades").hidden = true;
        document.getElementById("sobre").hidden = true;

        document.getElementById("exercicios").hidden = true;
        document.getElementById("sedentarismo").hidden = true;
        document.getElementById("alimentacao").hidden = true;
        document.getElementById("feedback").hidden = true;

        document.getElementById(secao).hidden = false;

        window.scrollTo(0, 0);

    }


    // Função para voltar ao início

    function voltarInicio() {

        document.getElementById("exercicios").hidden = true;
        document.getElementById("sedentarismo").hidden = true;
        document.getElementById("alimentacao").hidden = true;
        document.getElementById("feedback").hidden = true;

        document.getElementById("inicio").hidden = false;
        document.getElementById("atividades").hidden = false;
        document.getElementById("sobre").hidden = false;

        window.scrollTo(0, 0);

    }


    // Exercícios em casa

    document.getElementById("btnExercicios")
        .addEventListener("click", function() {
            abrirSecao("exercicios");
        });

    document.getElementById("btnVoltarExercicios")
        .addEventListener("click", voltarInicio);


    // Combate ao sedentarismo

    document.getElementById("btnSedentarismo")
        .addEventListener("click", function() {
            abrirSecao("sedentarismo");
        });

    document.getElementById("btnVoltarSedentarismo")
        .addEventListener("click", voltarInicio);


    // Alimentação saudável

    document.getElementById("btnAlimentacao")
        .addEventListener("click", function() {
            abrirSecao("alimentacao");
        });

    document.getElementById("btnVoltarAlimentacao")
        .addEventListener("click", voltarInicio);


    // Navegação do cabeçalho

    document.getElementById("navInicio")
        .addEventListener("click", function(event) {
            event.preventDefault();
            voltarInicio();
        });

    document.getElementById("navSobre")
        .addEventListener("click", function(event) {
            event.preventDefault();
            voltarInicio();
            document.getElementById("sobre").scrollIntoView();
        });


    // Seção de feedback

    document.getElementById("navFeedback")
        .addEventListener("click", function(event) {
            event.preventDefault();
            abrirSecao("feedback");
        });

    document.getElementById("btnVoltarFeedback")
        .addEventListener("click", voltarInicio);

});