import { Injectable } from "@nestjs/common";
import { PedidoDTO } from "./dto/pedido.dto";
import { ProdutoDTO } from "./dto/produto.dto";


class CaixaInstancia {
    tipo: string;
    altura: number;
    largura: number;
    comprimento: number;
    produtos: ProdutoDTO[] = [];

    constructor(tipo: string, altura: number, largura: number, comprimento: number) {
        this.tipo = tipo;
        this.altura = altura;
        this.largura = largura;
        this.comprimento = comprimento;
    }

    get volumeRestante(): number {
        const volumeTotal = this.altura * this.largura * this.comprimento;
        const volumeUsado = this.produtos.reduce((acc, p) => acc + p.dimensoes.altura * p.dimensoes.largura * p.dimensoes.comprimento, 0);
        return volumeTotal - volumeUsado;
    }

    adicionarProduto(produto: ProdutoDTO) {
        this.produtos.push(produto);
    } 
}

class Caixa1 extends CaixaInstancia {
    constructor() {
        super('Caixa 1', 30, 40, 80);
    }
}

class Caixa2 extends CaixaInstancia {
    constructor() {
    super('Caixa 2', 50, 50, 40);
    }
}

class Caixa3 extends CaixaInstancia {
    constructor() {
        super('Caixa 3', 50, 80, 60);
    }
}


@Injectable()
export class PedidosService {

    retornarPedidos(pedidos: PedidoDTO[]) {
        return pedidos.map(pedido => {
        // ordena a lista por volume
            const listaProdutos = pedido.produtos
            .map(prod => ({
                produto: prod,
                volume: this.calcularVolumeProduto(prod),
            }))
            .sort((a, b) => b.volume - a.volume);

            const caixas: CaixaInstancia[] = [];

            listaProdutos.forEach(item => {
                let colocado = false;

                // tenta colocar em uma caixa já aberta
                for (const caixa of caixas) {
                    if (this.comparaDimensoes(caixa, item.produto) && item.volume <= caixa.volumeRestante) {
                        caixa.adicionarProduto(item.produto);
                        colocado = true;
                        break;
                    }
                }

                // se nao couber em nenhuma caixa existente abre uma nova
                if (!colocado) {
                    const novaCaixa = this.selecionarCaixa(item.produto);
                    if (novaCaixa) {
                        novaCaixa.adicionarProduto(item.produto);
                        caixas.push(novaCaixa);
                    } 
                    else {
                    // marca como nao embalado
                        console.warn(`Produto ${item.produto.produto_id} não cabe em nenhuma caixa`);
                        caixas.push({
                            tipo: 'SEM CAIXA',
                            produtos: [item.produto],
                        } as any);
                    }
                }
            });

            return {
                pedidoId: pedido.pedido_id,
                caixas: caixas.map(c => ({
                    tipo: c.tipo,
                    produtos: c.produtos.map(p => p.produto_id),
                })),
            };
        });
    }

    private calcularVolumeProduto(produto: ProdutoDTO) {
        return (
            produto.dimensoes.altura *
            produto.dimensoes.comprimento *
            produto.dimensoes.largura
        );
    }

    private comparaDimensoes(caixa: CaixaInstancia, produto: ProdutoDTO) {
        return (
        produto.dimensoes.altura <= caixa.altura &&
        produto.dimensoes.comprimento <= caixa.comprimento &&
        produto.dimensoes.largura <= caixa.largura
        );
    }

    // decide qual caixa abrir para um produto novo, dando prioridade para a maior caixa
    private selecionarCaixa(produto: ProdutoDTO): CaixaInstancia | null {
        if (this.comparaDimensoes(new Caixa3(), produto)) return new Caixa3();
        if (this.comparaDimensoes(new Caixa2(), produto)) return new Caixa2();
        if (this.comparaDimensoes(new Caixa1(), produto)) return new Caixa1();
        return null;
    }
}