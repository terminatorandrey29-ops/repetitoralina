import Head from 'next/head';
import App from '../src/App';

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Алина Тураева — репетитор начальных классов</title>
        <meta name="description" content="Репетитор начальных классов по математике и русскому языку в Екатеринбурге." />
        <meta name="theme-color" content="#fffaf4" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <App />
    </>
  );
}
