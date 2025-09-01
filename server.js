// Importar pacotes/bibliotecas
import express from "express";
import dotenv from "dotenv";

import dados from "./src/data/dados.js";
const { bruxos, varinhas, pocoes, casas, animais } = dados;

// Criar aplicação com Express e configurar para aceitar JSON
const app = express();
app.use(express.json());

// Carregar variáveis de ambiente e definir constante para porta do servidor
dotenv.config();
const serverPort = process.env.PORT || 3001;

// Rota principal GET para "/"
app.get("/", (req, res) => {
    res.send("🚀 Servidor funcionando...");
});


// Aqui vão todas suas Rotas
// Query Parameters no Node.js - API de Hogwarts
app.get('/bruxos', (req, res) => {
    const { casa, ano, especialidade, nome } = req.query;
    let resultado = bruxos;
  
    if (casa) {
        resultado = resultado.filter((b) => b.casa.toLowerCase().includes(casa.toLowerCase()));
    }
  
    if (ano) {
      resultado = resultado.filter(b => b.ano == ano);
    }
  
    if (especialidade) {
      resultado = resultado.filter(b => b.especialidade.toLowerCase().includes(especialidade.toLowerCase()));
    }
  
    if (nome) {
      resultado = resultado.filter(b => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }
  
    res.status(200).json({
      total: resultado.length,
      data: resultado
    });
});

// Body - Adicionar ou editar o Bruxo, e ele é o corpo da requisição

// Body Parameters no Node.js - Criar novo bruxo
app.use(express.json()); // Middleware obrigatório!

app.post('/bruxos', (req, res) => {
    // Acessando dados do body
    const { nome, casa, ano, varinha, mascote, patrono, especialidade, vivo } = req.body;
    
    console.log('Dados recebidos:', req.body);
    
    // Validação básica
    if (!nome || !casa) {
        return res.status(400).json({
            success: false,
            message: "Nome e casa são obrigatórios para um bruxo!"
        });
    }
    
    // Criar novo bruxo
    const novoBruxo = {
        id: bruxos.length + 1,
        nome,
        casa: casa,
        ano: parseInt(ano),
        varinha: varinha,
        mascote: mascote,
        patrono: patrono,
        especialidade: especialidade || "Em desenvolvimento",
        vivo: vivo
    };
    
    // Adicionar à lista de bruxos
    bruxos.push(novoBruxo);
    
    res.status(201).json({
        success: true,
        message: "Novo bruxo adicionado a Hogwarts!",
        data: novoBruxo
    });
});

// Rota das varinhas

app.get('/varinhas', (req, res) => {
    const { material, nucleo, comprimento } = req.query;
    let resultado = varinhas;
  
    if (material) {
        resultado = resultado.filter((m) => m.material.toLowerCase().includes(material.toLowerCase()));
    }
  
    if (nucleo) {
        resultado = resultado.filter((n) => n.nucleo.toLowerCase().includes(nucleo.toLowerCase()));
    }

    if (comprimento) {
        resultado = resultado.filter((c) => c.comprimento.toLowerCase().includes(comprimento.toLowerCase()));
    }
  
    res.status(201).json({
      total: resultado.length,
      data: resultado
    });
});

// Criar uma nova varinha
app.post('/varinhas', (req, res) => {
    const { material, nucleo, comprimento } = req.body;
   
    console.log('Dados recebidos:', req.body);
    
  
    if (!material || !nucleo || !comprimento) {
        return res.status(404).json({
            sucess: false,
            message: "Material, núcleo e comprimento são obrigatórios!"
        });
    }

    const novaVarinha = {
        id: varinhas.length + 1,
        material,
        nucleo,
        comprimento,
    };

    varinhas.push(novaVarinha);


    res.status(201).json({
        sucess: true,
        message: "Nova varinha criada com sucesso!",
        data: novaVarinha
    });
});


// Rota animais 

app.get('/animais', (req, res) => {
    const { nome, tipo } = req.query;
    let resultado = animais;
  
    if (nome) {
        resultado = resultado.filter((n) => n.nome.toLowerCase().includes(nome.toLowerCase()));
    }

    if (tipo) {
        resultado = resultado.filter((t) => t.tipo.toLowerCase().includes(tipo.toLowerCase()));
    }

    res.status(200).json({
        total: resultado.length,
        data: resultado
      });
});

// Rota poções

app.get('/pocoes', (req, res) => {
    const { nome, efeito } = req.query;
    let resultado = pocoes;
  
    if (nome) {
        resultado = resultado.filter((n) => b.nome.toLowerCase().includes(nome.toLowerCase()));
    }

    if (efeito) {
        resultado = resultado.filter((e) => b.efeito.toLowerCase().includes(efeito.toLowerCase()));
    }

    res.status(200).json({
        total: resultado.length,
        data: resultado
      });
});

// Iniciar servidor escutando na porta definida
app.listen(serverPort, () => {
    console.log(`🚀 Servidor rodando em http://localhost:${serverPort} 🚀`);
});