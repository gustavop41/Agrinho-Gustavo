// ==================== LÓGICA (JAVASCRIPT) ====================

// Função executada ao clicar no botão "Campo"
function mostrarCampo() {
  // 1. Altera a imagem para campo.jpeg
  const imagem = document.getElementById('imagemExibida');
  imagem.src = "campo.jpeg";
  imagem.alt = "Imagem do Campo";
  imagem.style.borderColor = "#2e7d32";

  // 2. Altera o texto exibido na caixa de mensagem
  document.getElementById('mensagem').innerText = 
    "🌾 O Campo destaca-se pela agricultura, pecuária, ar puro e contato direto com a natureza.";
  
  // 3. Altera o texto do título
  document.getElementById('titulo').innerText = "O Campo (Zona Rural)";
  
  // 4. Modifica as cores das bordas, do título e do fundo para tons de verde
  document.getElementById('cardContainer').style.borderColor = "#2e7d32";
  document.getElementById('titulo').style.color = "#2e7d32";
  document.getElementById('mensagem').style.backgroundColor = "#e8f5e9";
  document.getElementById('mensagem').style.borderColor = "#a5d6a7";
}

// Função executada ao clicar no botão "Cidade"
function mostrarCidade() {
  // 1. Altera a imagem para cidade.jpeg
  const imagem = document.getElementById('imagemExibida');
  imagem.src = "cidade.jpeg";
  imagem.alt = "Imagem da Cidade";
  imagem.style.borderColor = "#1565c0";

  // 2. Altera o texto exibido na caixa de mensagem
  document.getElementById('mensagem').innerText = 
    "🏙️ A Cidade destaca-se pelo comércio, indústrias, grande tráfego e acesso a serviços diversos.";
  
  // 3. Altera o texto do título
  document.getElementById('titulo').innerText = "A Cidade (Zona Urbana)";
  
  // 4. Modifica as cores das bordas, do título e do fundo para tons de azul
  document.getElementById('cardContainer').style.borderColor = "#1565c0";
  document.getElementById('titulo').style.color = "#1565c0";
  document.getElementById('mensagem').style.backgroundColor = "#e3f2fd";
  document.getElementById('mensagem').style.borderColor = "#90caf9";
}