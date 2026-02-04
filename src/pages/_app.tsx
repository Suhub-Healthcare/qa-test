import type { AppProps } from 'next/app';
import Head from 'next/head';
import Link from 'next/link';
import '@/styles/globals.css';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Task Manager</title>
        <meta name="description" content="Simple task management application" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <header className="header">
        <div className="header-content">
          <h1>Task Manager</h1>
          <nav className="nav-links">
            <Link href="/">Tasks</Link>
            <Link href="/tasks/new">New Task</Link>
          </nav>
        </div>
      </header>
      <main className="container">
        <Component {...pageProps} />
      </main>
    </>
  );
}
