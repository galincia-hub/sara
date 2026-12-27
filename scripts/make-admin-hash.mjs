import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const password = process.env.ADMIN_PASSWORD ?? readFileSync(0);
if (password.length === 0) {
  process.stderr.write('ADMIN_PASSWORD가 비어 있습니다. 환경변수 또는 표준입력으로 비밀번호를 전달하세요.\n');
  process.exitCode = 1;
} else {
  const hash = createHash('sha256').update(password).digest('hex');
  process.stdout.write(hash + '\n');
}
