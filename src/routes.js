const {Router}= require ("express");
const {
        listMesas, 
    buscarPedido,
    criarPedidos,
    atualizarPedido,
    atualizarSts,
    cancel
}= require("./mesaControler/mesas")
const verifyToken = require("./middlewares/auth.middleware");

const routes=Router();

routes.get("/",(request, response) => {
response.status(200).json("restaurtante de pe");
});

routes.get("/mesas", listMesas);
routes.get("/mesas/:id", buscarPedido);
routes.post("/mesas", criarPedidos); 
routes.patch("/mesas/:id", atualizarPedido);
routes.put("/mesas/:id/status", atualizarSts)
routes.delete("/mesas/:id",cancel);



module.exports = routes;