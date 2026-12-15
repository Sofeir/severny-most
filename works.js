/* Работы «до и после».
   Как добавить: положить фото в папку works/ и дописать строку в WORKS (новые сверху).
   Поля: title (что сделали), note (одна строка пояснения, можно убрать), before и after (пути к фото; before можно не указывать).
   Пока список пуст, пункт «Работы» в шапке и подборка на главной скрыты, а страница works.html показывает «скоро». */
window.WORKS=[
  // {title:'Замена дисплея iPhone 13', note:'Ремонт за один день, гарантия 365 дней', before:'works/01-before.jpg', after:'works/01-after.jpg'},
];

window.workCard=w=>`<figure class="w-card glass"><div class="w-pics">${w.before?`<span class="w-pic"><img src="${w.before}" alt="До ремонта: ${w.title}" loading="lazy"><b>До</b></span>`:''}<span class="w-pic"><img src="${w.after}" alt="${w.before?'После ремонта: ':''}${w.title}" loading="lazy">${w.before?'<b>После</b>':''}</span></div><figcaption><span class="title-3">${w.title}</span>${w.note?`<span class="body-6">${w.note}</span>`:''}</figcaption></figure>`;
