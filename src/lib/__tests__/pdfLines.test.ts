import { describe, it, expect } from 'vitest';
import { buildLines } from '../pdfDecrypt';

describe('buildLines', () => {
  it('junta itens da mesma linha em ordem X, mesmo fora de ordem', () => {
    const t = (str: string, x: number, y: number) => ({ str, transform: [1, 0, 0, 1, x, y] });
    const lines = buildLines([t('-R$ 50,00', 400, 700), t('16/09', 10, 701), t('Pix Mercado', 100, 700), t('17/09', 10, 680), t('R$ 10,00', 400, 680)]);
    expect(lines).toEqual(['16/09 Pix Mercado -R$ 50,00', '17/09 R$ 10,00']);
  });
});
