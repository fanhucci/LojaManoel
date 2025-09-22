import { ApiProperty } from "@nestjs/swagger";

export class ProdutoDTO{
  @ApiProperty({description:'Id do produto'})
  produto_id: string;

  @ApiProperty({example:{altura: 10, largura: 20, comprimento:30}})
  dimensoes:{
    altura: number,
    largura: number,
    comprimento: number
  }
}