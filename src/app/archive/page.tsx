interface Post {
  id: number;
  title: string;
  body: string;
}

async function getNews(): Promise<Post[]> {
  const response = await fetch(
    'https://jsonplaceholder.typicode.com/posts?_limit=10',
    { cache: 'force-cache' }
  );

  if (!response.ok) {
    throw new Error('Не удалось загрузить новости');
  }

  return response.json();
}

export default async function ArchivePage() {
  const news = await getNews();
  const generatedAt = new Date().toLocaleString('ru-RU');

  return (
    <main>
      <h1>Архив новостей колледжа</h1>

      <p>Страница собрана: {generatedAt}</p>

      <ul>
        {news.map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}