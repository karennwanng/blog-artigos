import { listarPosts } from "@/lib/artigos";
import Link from "next/link";

/*
Representa a página inicial do site.
Ela busca a lista de artigos chamando listarPosts().
Como os artigos ficam no arquivo JSON, que está no servidor, a página não precisa de interação do usuário para ser montada: ela percorre a lista, monta os links e já chega pronta ao navegador, sem useEffect nem "use client".
*/
export default async function Home() {
  const posts = listarPosts();

  /*
  O key é uma identificação única que o React utiliza para reconhecer cada item da lista.
  O Link conecta a página inicial às páginas individuais dos artigos.
  O href indica para onde o link leva o visitante.
  */
  return (
    <>
      <main>
        <h1>Meus artigos</h1>
        <ul>
          {posts.map((post) => (
            <li key={post.slug}>
              <Link href={`/artigos/${post.slug}`}>{post.titulo}</Link>
            </li>
          ))}
        </ul>
      </main>
    </>
  )
}