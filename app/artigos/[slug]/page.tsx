import { buscarPostPorSlug, listarPosts } from "@/lib/artigos";
import { notFound } from "next/navigation";
import Link from "next/link";

/*
Função que cria uma lista com os slugs de todos os artigos e devolve para o Next.js.
O post é apenas um nome temporário para cada artigo da lista, e cada item devolvido é um objeto com o slug.
Com essa lista, o Next.js gera uma página pronta para cada artigo durante o build, antes de publicar o site.
*/
export async function generateStaticParams() {
    return listarPosts().map((post) => ({ slug: post.slug }));
}
/*
Função utilizada pelo navegador e pelos mecanismos de busca, que define o título e a descrição da página.
Ela procura o artigo pelo slug e, se não encontrar, mostra a página 404 (não encontrado).
O título da página é o título do artigo, e o slice limita o conteúdo a 150 caracteres para a descrição.
*/
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = buscarPostPorSlug(slug);

    if (!post) {
        notFound();
    }

    return {
        title: post.titulo,
        description: post.conteudo.slice(0, 150),
    };
}
/*
Monta e exibe a página do artigo.
O params espera o parâmetro da URL, extrai o slug e procura o artigo correspondente.
*/
export default async function ArtigosPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = buscarPostPorSlug(slug);

    if (!post) {
        notFound();
    }
    /*
    Mostra na tela o título, o autor, a data e o conteúdo do artigo.
    */
    return (
        <>
            <main>
                <Link href="/">Voltar para os artigos</Link>
                <h1>{post.titulo}</h1>
                <p>{post.autor}</p>
                <p>{post.data}</p>
                <p>{post.conteudo}</p>
            </main>
        </>
    )
}