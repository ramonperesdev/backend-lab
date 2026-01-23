import { IncomingMessage } from 'http';

// Função para fazer parsing do body JSON
export function parseBody(req: IncomingMessage): Promise<any> {
  return new Promise((resolve, reject) => {
    let body = '';
    
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    
    req.on('end', () => {
      try {
        const data = body ? JSON.parse(body) : {};
        resolve(data);
      } catch (error) {
        reject(new Error('Invalid JSON'));
      }
    });
    
    req.on('error', (error) => {
      reject(error);
    });
  });
}

export function extractId(url: string | undefined): number | null {
  if (!url) return null;
  
  const match = url.match(/\/api\/todos\/(\d+)/);
  return match ? parseInt(match[1], 10) : null;
}