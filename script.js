class OrdemServico {

      constructor(nomeCliente, equipamento, valorBruto, avista) {
        this.nomeCliente = nomeCliente;
        this.equipamento = equipamento;
        this.valorBruto = valorBruto;
        this.avista = avista; 
        this.valorFinal = this.calcularValorFinal();
      }

      
      calcularValorFinal() {
        if (this.avista) {
          return this.valorBruto - (this.valorBruto * 0.10);
        }
        return this.valorBruto;
      }

      
      gerarCardHTML() {
        const descontoTexto = this.avista
          ? `<p class="desconto">Desconto de 10% aplicado</p>`
          : "";

        return `
          <div class="card">
            <h3>${this.equipamento}</h3>
            <p><strong>Cliente:</strong> ${this.nomeCliente}</p>
            <p><strong>Valor bruto:</strong> R$ ${this.valorBruto.toFixed(2)}</p>
            ${descontoTexto}
            <p class="valor-final">Total: R$ ${this.valorFinal.toFixed(2)}</p>
          </div>
        `;
      }
    }

    
    function criarOrdem() {

      
      const nomeCliente = document.getElementById("nomeCliente").value;
      const equipamento = document.getElementById("equipamento").value;
      const valorBruto = parseFloat(document.getElementById("valorBruto").value);
      const formaPagamento = document.getElementById("formaPagamento").value;

      
      if (nomeCliente === "" || equipamento === "" || isNaN(valorBruto)) {
        alert("Por favor, preencha todos os campos corretamente.");
        return;
      }

      const pagamentoAvista = (formaPagamento === "avista");

      
      const novaOrdem = new OrdemServico(nomeCliente, equipamento, valorBruto, pagamentoAvista);

      
      const areaCards = document.getElementById("areaCards");
      areaCards.innerHTML = novaOrdem.gerarCardHTML() + areaCards.innerHTML;

      
      document.getElementById("nomeCliente").value = "";
      document.getElementById("equipamento").value = "";
      document.getElementById("valorBruto").value = "";
    }