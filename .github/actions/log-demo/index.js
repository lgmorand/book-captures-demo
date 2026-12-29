const en = process.env.INPUT_LANG === 'en';
const t = en
  ? ['my warning message', 'my error message', 'Text in cyan', 'Or a red background', 'Or just bold text']
  : ["mon message d'avertissement", "mon message d'erreur", 'Du texte en cyan', 'Ou un fond rouge', 'Ou simplement du texte en gras'];

console.log(en ? 'Here is some log' : 'Voici un log');
console.log(`::warning::${t[0]}`);
console.log(`::error::${t[1]}`);
console.log(`\u001b[38;5;6m${t[2]}`);
console.log(`\u001b[48;2;255;0;0m${t[3]}`);
console.log(`\u001b[1m${t[4]}`);
console.log('::group::A group of logs');
console.log('my first log');
console.log('my second log');
console.log('my third log');
console.log('::endgroup::');
