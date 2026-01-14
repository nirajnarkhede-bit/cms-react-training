import Comic from './components/Comic/Comic';
import { comicsData } from './data/comics';

export default function Home() {
  return (
    <div style={{ padding: '40px 20px', backgroundColor: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '30px', color: '#1a1a1a' }}>
          Marvel Comics
        </h1>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {comicsData.map((comic) => (
            <Comic key={comic.id} comic={comic} />
          ))}
        </div>
      </div>
    </div>
  );
}
