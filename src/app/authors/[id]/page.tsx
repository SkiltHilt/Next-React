import { Suspense } from 'react';
import { notFound } from 'next/navigation';

interface User {
  id: number;
  name: string;
  email: string;
}

interface Post {
  id: number;
  title: string;
  body: string;
}

// Получаем новости автора отдельно
async function AuthorPosts({ userId }: { userId: string }) {
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
    { cache: 'force-cache' }
  );

  if (!response.ok) {
    throw new Error('Не удалось загрузить новости автора');
  }

  const posts: Post[] = await response.json();

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <h3>{post.title}</h3>
          <p>{post.body}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Сначала получаем информацию об авторе
  const response = await fetch(
    `https://jsonplaceholder.typicode.com/users/${id}`,
    { cache: 'force-cache' }
  );

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error('Не удалось загрузить автора');
  }

  const author: User = await response.json();

  return (
    <main>
      <h1>Профиль автора</h1>

      <p>Имя: {author.name}</p>
      <p>Email: {author.email}</p>

      <h2>Новости автора</h2>

      <Suspense fallback={<p>Загружаем новости автора...</p>}>
        <AuthorPosts userId={id} />
      </Suspense>
    </main>
  );
}