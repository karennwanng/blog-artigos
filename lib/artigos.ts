import artigosJson from "../data/artigos.json";
import slugify from "slugify";

/*
Essa função devolve uma lista de artigos do tipo Post.
O ...artigo copia as propriedades que já existem no objeto e acrescenta o slug.
O slug é gerado somente aqui para que a home e a página do artigo usem sempre o mesmo valor, evitando retrabalho e links quebrados.
- lower: true: transforma as letras em minúsculas.
- strict: true: remove os caracteres que não são permitidos em um slug, incluindo pontuação e caracteres especiais.
*/
export function listarPosts(): Post[] {
    return artigosJson.map((artigo) => {
        return { ...artigo, slug: slugify(artigo.titulo, { lower: true, strict: true }) }
    })
}

/*
O find() percorre uma lista procurando o primeiro elemento que atende a uma condição.
Ele verifica um por um até encontrar o que procura, ou devolve undefined se nenhum corresponder.
Esse undefined é o que faz o notFound() funcionar na página do artigo.
*/
export function buscarPostPorSlug(slug: string) {
    return listarPosts().find((post) => post.slug === slug)
}

type Post = {
    id: number;
    titulo: string;
    autor: string;
    data: string;
    conteudo: string;
    slug: string;
};