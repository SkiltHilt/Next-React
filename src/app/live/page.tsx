interface Post {
  id: number;
  title: string;
  body: string;
}

async function getRandomNews(): Promise<Post> {
  const randomId = Math.floor(Math.random() * 100) + 1;

  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts/${randomId}`,
    { cache: 'no-store' }
  );

  if (!response.ok) {
    throw new Error('Не удалось загрузить новость');
  }

  return response.json();
}

export default async function LivePage() {
  const post = await getRandomNews();
  const serverTime = new Date().toLocaleString('ru-RU');

  return (
    <main>
      <h1>Новости в реальном времени</h1>

      <p>Текущее серверное время: {serverTime}</p>

      <h2>{post.title}</h2>
      <p>{post.body}</p>
    </main>
  );
}