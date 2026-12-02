# Importar extrato PDF com senha (C6)

## O que já existe
O app já pede a senha quando o PDF é protegido, nas telas de importação ("Importar extrato" e o assistente de importação). A senha fica no navegador; só o texto lido segue para a IA. O arquivo enviado é desse tipo (proteção padrão de 128 bits), que o leitor atual suporta.

## O que vou fazer
1. Testar a importação com este extrato de ponta a ponta no navegador, para achar onde ele falha hoje (abrir, ler as páginas, ou separar as transações).
2. Corrigir o ponto de falha encontrado, por exemplo:
   - leitura das linhas do extrato C6 (data, descrição e valor na mesma linha, valores com sinal e "R$");
   - mensagem clara quando a senha estiver errada, com nova tentativa no mesmo aviso;
   - aviso claro se o PDF for só imagem escaneada.
3. Permitir anexar PDF com senha também pelo chat, abrindo o mesmo aviso de senha.
4. Mostrar a dica da senha mais comum do C6 no aviso (ex.: "geralmente os 6 primeiros dígitos do CPF"), sem guardar a senha.
5. Rodar os testes e conferir as transações extraídas antes de confirmar.

## Detalhes técnicos
- `src/lib/pdfDecrypt.ts` (pdfjs-dist, RC4 V2/R3): melhorar reconstrução de linhas ordenando itens por Y/X.
- `supabase/functions/parse-statement`: reforçar prompt para o layout C6 quando recebe `pdfText`.
- Chat: rotear anexos `.pdf` por `parseStatementPDF(file, requestPdfPassword)`.
- Teste unitário da montagem de linhas a partir de itens de texto.
