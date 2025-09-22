import { ApiProperty } from "@nestjs/swagger"
import { ProdutoDTO } from "./produto.dto"

export class PedidoDTO{
    @ApiProperty({description:'Id do pedido'})
    pedido_id: number;

    @ApiProperty({type:[ProdutoDTO], description:'Lista de produtos'})
    produtos:ProdutoDTO[]
}