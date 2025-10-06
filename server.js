// Importar o Express
const express = require('express');
const app = express();

// Configurar para receber JSON nas requisições
app.use(express.json());

// Banco de dados em memória (array simples)
let tarefas = [];
let proximoId = 1;

// ROTA 1: Criar nova tarefa (POST)
app.post('/tarefas', (req, res) => {
    const { titulo, responsavel, dataEntrega } = req.body;
    
    const novaTarefa = {
        id: proximoId++,
        titulo,
        responsavel,
        dataEntrega,
        dataCriacao: new Date().toISOString()
    };
    
    tarefas.push(novaTarefa);
    res.status(201).json(novaTarefa);
});

// ROTA 2: Listar todas as tarefas (GET)
app.get('/tarefas', (req, res) => {
    res.json(tarefas);
});

// ROTA 3: Atualizar tarefa (PUT)
app.put('/tarefas/:id', (req, res) => {
    const { id } = req.params;
    const { titulo, responsavel, dataEntrega } = req.body;
    
    const tarefa = tarefas.find(t => t.id === parseInt(id));
    
    if (!tarefa) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
    }
    
    if (titulo) tarefa.titulo = titulo;
    if (responsavel) tarefa.responsavel = responsavel;
    if (dataEntrega) tarefa.dataEntrega = dataEntrega;
    
    res.json(tarefa);
});

// ROTA 4: Excluir tarefa (DELETE)
app.delete('/tarefas/:id', (req, res) => {
    const { id } = req.params;
    const indice = tarefas.findIndex(t => t.id === parseInt(id));
    
    if (indice === -1) {
        return res.status(404).json({ erro: 'Tarefa não encontrada' });
    }
    
    tarefas.splice(indice, 1);
    res.status(204).send();
});

// Iniciar o servidor
const PORTA = 3000;
app.listen(PORTA, () => {
    console.log(`✅ Servidor rodando em http://localhost:${PORTA}`);
});
