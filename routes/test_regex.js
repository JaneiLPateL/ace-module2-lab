const r = /^\s*(?:'[^'\\]*(?:\\.[^'\\]*)*'|"[^"\\]*(?:\\.[^"\\]*)*"|\d+)(?:\s*\+\s*(?:'[^'\\]*(?:\\.[^'\\]*)*'|"[^"\\]*(?:\\.[^"\\]*)*"|\d+))*\s*$/;

const testCases = [
  "'<script>alert(`xss`)</script>'",
  '"test" + "ing" + 123',
  "process.exit()",
  "'a' + process.mainModule",
  "'a\\\\' + 'b'",
  "'a\\\\\\' + 'b'",
  "123 + 456",
  "''",
  '""',
];

for (const tc of testCases) {
  console.log(tc, "=>", r.test(tc));
}
