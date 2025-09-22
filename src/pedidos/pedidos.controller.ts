import { Controller,Post,Body } from "@nestjs/common";
import { PedidosService } from "./pedidos.service";
import { ApiTags } from "@nestjs/swagger";
import { PedidosWrapperDTO } from "./dto/pedidos.wrapper";

@ApiTags('Pedidos')
@Controller('Pedidos')
export class PedidosController{
    constructor(private readonly pedidosService:PedidosService){}
  @Post()
  receberPedidos(@Body() wrapper:PedidosWrapperDTO){
    const listaPedidos = wrapper.pedidos 
    return this.pedidosService.retornarPedidos(listaPedidos);
  }

}