import styles from './Detail.module.css';

interface Creator {
  resourceURI: string;
  name: string;
  role: string;
}

interface DetailProps {
  title: string;
  issueNumber: number;
  publishDate: string;
  creators: Creator[];
}

export default function Detail({ title, issueNumber, publishDate, creators }: DetailProps) {
  const formattedDate = new Date(publishDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const creatorsByRole = creators.reduce((acc: Record<string, string[]>, creator) => {
    if (!acc[creator.role]) {
      acc[creator.role] = [];
    }
    acc[creator.role].push(creator.name);
    return acc;
  }, {});

  return (
    <div className={styles.detail}>
      <h2 className={styles.title}>{title}</h2>
      
      {issueNumber > 0 && (
        <p className={styles.issueNumber}>Issue #{issueNumber}</p>
      )}
      
      <p className={styles.publishDate}>{formattedDate}</p>
      
      <div className={styles.creators}>
        <h3 className={styles.creatorsTitle}>Credits</h3>
        {Object.entries(creatorsByRole).map(([role, names]) => (
          <div key={role} className={styles.creatorGroup}>
            <span className={styles.role}>{role}:</span>
            <span className={styles.names}>{names.join(', ')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
