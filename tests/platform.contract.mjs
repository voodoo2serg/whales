import assert from 'node:assert/strict';
import {readFile,readdir,access} from 'node:fs/promises';
import path from 'node:path';
const root=process.argv[2]||'.';
const pages=(await readdir(root)).filter(f=>f.endsWith('.html'));
assert.ok(pages.length>=102,'Expected full demo platform');
for(const page of pages){const html=await readFile(path.join(root,page),'utf8');assert.match(html,/<html lang="ru">/);for(const [,link] of html.matchAll(/(?:href|src)="([^"]+)"/g)){if(/^(?:https?:|mailto:|#|data:)/i.test(link))continue;const target=link.split(/[?#]/)[0];if(!target)continue;assert.ok(!target.startsWith('/')&&!target.includes('..'),'Non-relative link: '+link);await access(path.join(root,target));}if(html.includes('class="dp"')){assert.match(html,/О проекте/);assert.doesNotMatch(html,/<form\b|mailto:maria-i-petrova/i);}}
console.log('PASS whales: '+pages.length+' static pages and relative links');

const home=await readFile(path.join(root,'index.html'),'utf8');assert.ok(!home.includes('dp-programs'));assert.match(home,/Я и киты!/);assert.match(home,/Киты благодарят/);const thanks=await readFile(path.join(root,'thanks.html'),'utf8');assert.match(thanks,/Потенциальное сотрудничество/);const care=await readFile(path.join(root,'care.html'),'utf8');assert.match(care,/id="donation"/);
