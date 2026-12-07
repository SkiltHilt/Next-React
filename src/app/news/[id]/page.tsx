import { notFound } from 'next/navigation';

interface Post {
  id: number;
  title: string;
  body: string;
}

// Кэш страницы обновляется не реже чем раз в 30 секунд
export const revalidate = 30;

async function getNews(id: string): Promise<Post | null> {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${id}`,
    { next: { revalidate: 30 } }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error('Не удалось загрузить новость');
  }

  return response.json();
}

// При сборке заранее создаём первые пять страниц
export async function generateStaticParams() {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=5',
    { cache: 'force-cache' }
  );

  const news: Post[] = await response.json();

  return news.map((post) => ({
    id: String(post.id),
  }));
}

export default async function NewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getNews(id);

  if (!post) {
    notFound();
  }

  const generatedAt = new Date().toLocaleString('ru-RU');

  return (
    <main>
      <h1>{post.title}</h1>
      <p>{post.body}</p>

      <p>Страница сформирована: {generatedAt}</p>
    </main>
  );
}