const mesas = require("./mesas.mock")


function listMesas (req, res){
    const {numero}= req.query;


if(numero){
    const filtro = mesas.filter((pedidos)=> pedido.numeroMesa === Number(numero));
}
//cria a constatnte filtro, filtra o numero do pedido do array pedidos, bota dentro do pedido.numemero o ===number(numero)

return res.status(200).json(mesas);
}

function buscarPedido(req, res){
    const pedido = mesas.find((item) => item.id === Number(req.params.id));
//mesma coisa, o find acha o item pedido e o bota no item.id o numero que foi pego dos parasms
if(!pedido){
    return res.status(404).json({erro: "pedido n encontrado"});
}
return res.status(200).json (pedido);


}

function criarPedidos(req, res){
    const {numeroMesa, pratoP, acom, obs, valor}=req.body || {};
//cria o arry com o svalores desejados
    if(!numeroMesa || !pratoP || valor===undefined ||valor===null ||valor===""){
        return res.status(400).json({erro:"numero da mesa, prato e valor sao obrigatorios"})
    } 

const NovoPedido={
    id: mesas.length ? mesas[mesas.length - 1].id + 1 : 1,
    numeroMesa,
    pratoP,
    acom,
    obs,
    valor,
    staus :"na fila"

};
mesas.push(NovoPedido);

return res.status(200).json(NovoPedido);

}


function atualizarPedido (req, res ){
    const index = mesas.findIndex((item)=>item.id=== Number(req.params.id));

    if (index === -1){
        return res.status(400).json({erro:"pedido nao encontrado"
        })
    }

    const {numeroMesa, pratoP, acom, obs, valor, status}= req.body || {};

    mesas[index]= {
        id: mesas[index].id,
        numeroMesa,
        pratoP,
        acom,
        obs,
        valor,
        status,

    };

    return res.status(200).json(mesas[index]);

}

function atualizarSts(req, res){
    const {status}=req.body|| {};
const stsV=["esperando", "preparando","pronto", "servido"];

if(!stsV,includes(status)){
return res.status(400).jsopn({erro:"status de pedido invalido"})


}

const pedido= mesas.find((item)=> item.id === Number(req.param.id));

  if (!pedido) {
    return res.status(404).json({ erro: "Pedido da mesa não encontrado" });
  }

  pedido.atatus= status;


  return res.status(200).json(pedido);
}

function cancel(req, res){
    const index= mesas.findIndex((item)=> item.id === Number(req.params.id));


     if (index === -1) {
    return res.status(404).json({ erro: "Pedido da mesa não encontrado" });
  }
mesas.splice(index, 1);

return res.status(200).json("pedido cancelado")

}

module.exports={
    listMesas, 
    buscarPedido,
    criarPedidos,
    atualizarPedido,
    atualizarSts,
    cancel
}