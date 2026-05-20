import serv from './app.js';

const port = 3000;

serv.app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
