const http = require('http');
const fs = require('fs'); 

const logger = (parametroPeticion) => {
    const fecha = new Date();
    console.log(`[${fecha}] Usuario accedió a ${parametroPeticion} con la solicitud`);
}

const loggerError = (parametro) => {
    const fecha = new Date();
    console.log(`[${fecha}] Usuario recibió un error al acceder a ${parametro.url} con la solicitud`);
}

const server = http.createServer((request, response) => {
    logger(request.url);

    if (request.url === '/') {
        response.end('Hola desde mi servidor Node.js');

    } else if (request.url === '/archivo') {
        fs.readFile('./public/index.html', (err, data) => {
            if (err) {
                loggerError(request);
                response.writeHead(500, { 'Content-Type': 'text/plain' });
                response.end('Error al leer el archivo HTML');
            } else {
                response.writeHead(200, { 'Content-Type': 'text/html' });
                response.end(data);
            }
        });

    } else {
        loggerError(request);
        response.writeHead(404, { 'Content-Type': 'text/plain' });
        response.end('Recurso no existe');
    }
});

server.listen(3050, () => {
    console.log(`Servidor escuchando en el puerto ${3050}`);
});
