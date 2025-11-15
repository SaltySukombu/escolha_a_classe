function escolherPersonagem(personagem) {

    let mensagem;
    switch(personagem) {
        case 'guerreiro':
            mensagem = '🛡️ voce escolheu o guerreiro!';
            break
        
        case 'mago':
            mensagem = '🧙‍♂️ voce escolheu o mago!';
            break

        case 'arqueiro':
            mensagem = '🏹 voce escolheu o arqueiro!';
            break

        default:
            mensagem = '⚠️ escolha invalida!';
    }

    document.getElementById("mensagem").innerText = mensagem;

}