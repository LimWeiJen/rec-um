
export function parseCSV(content: string): Record<string, string>[] {
  const lines = content.trim().split('\n');
  if (lines.length === 0) return [];
  
  // Parse headers
  const headers = parseLine(lines[0]);
  
  return lines.slice(1).map(line => {
    // Skip empty lines
    if (!line.trim()) return {} as Record<string, string>;
    
    const values = parseLine(line);
    return headers.reduce((obj, header, index) => {
      // Clean header and value
      const key = header?.trim();
      if (key) {
        obj[key] = values[index] !== undefined ? values[index] : '';
      }
      return obj;
    }, {} as Record<string, string>);
  });
}

function parseLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      if (i + 1 < line.length && line[i + 1] === '"') {
        // Handle escaped quotes
        current += '"';
        i++;
      } else {
        // Toggle quotes
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current);
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current);
  return result;
}
