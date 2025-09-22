import { ApiProperty } from '@nestjs/swagger';
import { PedidoDTO } from './pedido.dto';

export class PedidosWrapperDTO {
  @ApiProperty({ type: [PedidoDTO], description: 'Lista de pedidos' })
  pedidos: PedidoDTO[];
}