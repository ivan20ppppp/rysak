/* один общий таймер; в свёрнутой игре перерисовки стоят */
(function(){var si=window.setInterval,ci=window.clearInterval,jobs={},n=0;
window.setInterval=function(f,ms){if(typeof f!=="function"||ms<200||ms>=5000||String(f).indexOf("performance.now")>=0)return si.apply(window,arguments);var id=--n;jobs[id]={f:f,ms:ms,at:Date.now()+ms};return id};
window.clearInterval=function(id){if(id<0)delete jobs[id];else ci.call(window,id)};
si.call(window,function(){if(document.hidden)return;var t=Date.now();Object.keys(jobs).forEach(function(k){var j=jobs[k];if(j&&t>=j.at-20){j.at=t+j.ms;try{j.f()}catch(e){setTimeout(function(){throw e},0)}}})},100)})();
;
var tapT=0;document.addEventListener("pointerdown",function(e){if(e.target.closest&&e.target.closest("#tap"))tapT=Date.now()},true);var lastEv=0;function calmEv(){return Date.now()-lastEv>480000}function tapping(){return Date.now()-tapT<3000}
;

(function(){
"use strict";
var DAY=40,KEY="rysak-express-v1",LOCSEC=16;

/* ---------- Тексты: ru / uk / en ---------- */
var D={
ru:{brand:"Симулятор курьера",
 "ev.k.bonus":"Бонус","bo.t":"Повышенный коэффициент!","bo.d":"Компания доплачивает: ×{0} к оплате заказов на {1} с. Нужно поймать стрелку в цветной зоне. Чем выше коэффициент, тем уже зона.","bo.go":"Нажми «Стоп», когда стрелка окажется в цветной зоне. Попытка одна.","bo.start":"Начать","bo.startSub":"×{0} на {1} с","bo.skip":"Пропустить","bo.skipSub":"бонус пропадёт","bo.stop":"Стоп","bo.win":"В точку!","bo.winD":"Оплата заказов ×{0} на {1} с.","bo.lose":"Мимо","bo.loseD":"Стрелка не попала в зону. Бонус не получен.","bo.ok":"Продолжить","bo.line":"Бонус ×{0}: ещё {1} с","bo.end":"Бонус закончился.",
 "set.voice":"Голоса","tap.rest":"Нет сил: отдыхай","tune.t":"Тюнинг","tune.d":"Доход +{0}%, усталость −{1}%, топливо −{2}%.","tune.next":"Каждый уровень даёт −3% к цене следующего транспорта.","tune.rent":"Тюнинг доступен только на купленном транспорте.","tune.done":"{0}: тюнинг, ур. {1}.","v.disc":"Скидка за улучшения прошлого транспорта",
 "cl.0":"Спасибо!","cl.1":"Наконец-то!","cl.2":"Вовремя!","cl.3":"Ого, быстро!","cl.4":"Пахнет вкусно!","cl.thx":"Это вам на чай!","cl.g0":"Долго ехали…","cl.g1":"Могли бы и быстрее.","cl.g2":"Уже остыло.","cu.0":"Держите!","cu.1":"Ваш заказ!","cu.2":"Приятного!",
 "w.left":"Износится через {0} дн.",worn:"Старая одежда износилась: купи новую.",
 "ev.k.fine":"Штраф","ev.k.br":"Поломка",
 "ev.fine.park.t":"Неправильная парковка","ev.fine.park.d":"Инспектор нашёл твой транспорт там, где нельзя. Штраф выписан.",
 "ev.fine.speed.t":"Превышение скорости","ev.fine.speed.d":"Камера на проспекте поймала тебя. Штраф уже в пути.",
 "ev.fine.red.t":"Красный свет","ev.fine.red.d":"Ты перебежал дорогу на красный. Патруль рядом.",
 "ev.fine.late.t":"Опоздал с заказом","ev.fine.late.d":"Клиент пожаловался в Симулятор курьера. Компания удерживает штраф.",
 "ev.br.foot.t":"Порвались ботинки","ev.br.bike.t":"Пробито колесо","ev.br.moped.t":"Заглох двигатель","ev.br.car.t":"Отказал мотор",
 "ev.br.d":"Прямо посреди заказа. Клиент ждёт. Что делаешь?",
 "ev.pay":"Оплатить","ev.paySub":"−{0} кр","ev.contest":"Оспорить","ev.contestSub":"45%: отменят, иначе −{0} кр","ev.ignore":"Не платить","ev.ignoreSub":"доход −{0}% на {1} дн.",
 "ev.fix":"Починить","ev.fixSub":"−{0} кр","ev.new":"Купить новое","ev.newSub":"−{0} кр, {1} дн. без поломок","ev.keep":"Оставить так","ev.keepSub":"доход −{0}% на {1} дн.",
 "ev.r.paid":"Штраф оплачен: −{0} кр.","ev.r.win":"Штраф отменили!","ev.r.lose":"Оспорить не вышло: −{0} кр.","ev.r.ign":"Штраф не оплачен. Доход временно снижен.","ev.r.fixed":"Починено: −{0} кр.","ev.r.new":"Куплено новое: −{0} кр.","ev.r.kept":"Едешь как есть. Доход временно снижен.",
 pen:"Штрафной режим: доход −{0}%, ещё {1} дн.",
 "b.happy":"Супер!","b.tired":"Уфф…","b.cold":"Бр-р!","b.hot":"Жарко!","b.sad":"Эх…","b.angry":"Тьфу!","b.tip":"Ура!",cur:"$",day:"День {0}",
 "tab.city":"Город","tab.orders":"Заказы","tab.veh":"Транспорт","tab.up":"Прокачка","tab.wear":"Одежда",
 "menu.title":"Симулятор курьера","menu.sub":"Кликер про доставку","menu.start":"Начать игру","menu.cont":"Продолжить","menu.ach":"Достижения","menu.set":"Настройки","menu.open":"Меню","back":"Назад",
 "set.lang":"Язык","set.sound":"Звуки","set.music":"Музыка","on":"Вкл","off":"Выкл","set.reset":"Начать заново","set.reset2":"Точно стереть прогресс? Нажми ещё раз","reset.done":"Игра начата заново.",
 "loc.label":"Район","loc.center":"Центр города","loc.park":"Парк","loc.market":"Рынок","loc.harbor":"Порт","loc.suburb":"Окраина","loc.industry":"Промзона",
 tap:"Доставить заказ",tapPay:"+{0} кр за рейс",energy:"Сил",tired:"Силы кончились: кнопка заблокирована, пока курьер не отдохнёт. Прокачай выносливость, чтобы отдых был короче.",rest:"Силы кончились: Авто работает втрое медленнее и платит вдвое меньше, пока курьер не отдохнёт.",
 "st.orders":"Доставлено","st.bag":"В сумке","st.tips":"Чаевые",via:"Транспорт: {0}.",viaFuel:"Транспорт: {0}. Топливо за рейс {1} кр.",
 "auto.label":"Авто","auto.lock":"Откроется после {0} кр заработанных (сейчас {1})","auto.on":"Курьер возит заказы сам: рейс каждые {0} с","auto.off":"Включи, и курьер будет возить заказы сам",
 dayNum:"день сезона {0} из {1}",fit:"{0}. Экипировка {1}%.",fitMiss:"{0}. Экипировка {1}%, не хватает: {2}.",
 tip:"Щедрые чаевые! Заказ оплачен втрое.",newSeason:"Новый сезон: {0}. {1}",rentLost:"{0}: нечем платить аренду, транспорт забрали вместе с залогом. Снова пешком.",repair:"{0}: поломка, ремонт {1} кр.",dayEnd:"День закончился. Аренда: −{0} кр",rentStart:"{0}: аренда, {1} кр в день, залог {2} кр.",bought:"{0} теперь твой.",depBack:"Залог {0} кр возвращён.",
 "v.title":"Транспорт","v.income":"Чистый доход за рейс","v.fuel":"Топливо за рейс","v.speed":"Скорость","v.tired":"Усталость за рейс","v.rent":"Аренда в день","v.dep":"Залог при аренде","v.buy":"Цена покупки","v.pay":"Покупка выгоднее аренды через","v.days":"{0} дн.","v.free":"бесплатно","v.none":"нет",
 "v.req":"Нужно:","v.rq.lvl":"уровень {0}","v.rq.total":"заработать {0} кр","v.rq.speed":"скорость ур. {0}","v.rq.stam":"выносливость ур. {0}","v.rq.bag":"сумка ур. {0}","rentSub":"{0} кр / день · залог {1}",
 "v.riding":"едешь","v.own":"твой","v.rented":"аренда","b.ride":"Ехать на нём","b.rent":"Арендовать","b.buy":"Купить","b.buyout":"Выкупить","b.ret":"Вернуть","b.up":"Улучшить","max":"максимум","lvl":"ур. {0} / {1}",
 "w.title":"Одежда","w.note":"Одежда носится один сезон: когда сезон меняется, она изнашивается, и её нужно покупать заново. Без нужной одежды доход и автодоставка падают на 30% за каждую недостающую вещь.","w.fitsOwn":"подходит сезону","w.owned":"куплено","w.need":"нужна сейчас","w.off":"не по сезону","w.season":"Сезон: {0}.","w.any":"подходит любому сезону","w.shoes":"Уровень {0} / {1}: +{2}% к доходу.",
 "u.title":"Прокачка",
 "a.title":"Достижения","a.count":"{0} из {1}","a.got":"Достижение: {0}",
 "s.winter.n":"Зима","s.spring.n":"Весна","s.summer.n":"Лето","s.autumn.n":"Осень",
 "s.winter.h":"Мороз: нужны куртка, шапка и перчатки","s.spring.h":"Мягкая погода, одежда не нужна","s.summer.h":"Жара: нужна лёгкая форма. Заказов больше, устаёшь быстрее","s.autumn.h":"Дожди: нужен дождевик",
 "v.foot.n":"Пешком","v.bike.n":"Велосипед","v.moped.n":"Мопед","v.car.n":"Машина",
 "v.foot.d":"Ноги и упрямство. Бесплатно, но медленно.","v.bike.d":"Бензин не нужен, заказ платит в 2,5 раза больше. Нужен накопленный капитал и залог.","v.moped.d":"Быстро и далеко. Топливо за каждый заказ, ремонт каждые несколько дней.","v.car.d":"Максимальный доход. Очень дорогой, с топливом и ремонтом.",
 "c.jacket":"Тёплая куртка","c.gloves":"Шапка и перчатки","c.rain":"Дождевик","c.light":"Лёгкая форма","c.shoes":"Обувь",
 "u.speed.n":"Скорость","u.stam.n":"Выносливость","u.luck.n":"Удача на чаевые","u.bag.n":"Сумка","u.disp.n":"Автодоставка",
 "u.speed.d":"Доход +8% за уровень (сейчас +{0}%), курьер и авто быстрее","u.stam.d":"Запас сил {0}, отдых {1} ед/с","u.luck.d":"Шанс щедрых чаевых (×3): {0}%","u.bag.d":"Заказов за рейс: {0}, рейс платит ×{1}","u.disp.d":"Рейс в режиме Авто каждые {0} с",
 "a.first.n":"Первый заказ","a.first.d":"Доставь один заказ","a.o100.n":"Сотня заказов","a.o100.d":"Доставь 100 заказов","a.o1000.n":"Тысяча заказов","a.o1000.d":"Доставь 1000 заказов",
 "a.bike.n":"Сел на велосипед","a.bike.d":"Пересядь на велосипед","a.moped.n":"Мопед","a.moped.d":"Пересядь на мопед","a.car.n":"За рулём","a.car.d":"Пересядь на машину","a.own.n":"Свой транспорт","a.own.d":"Купи любой транспорт насовсем",
 "a.tip.n":"Щедрый клиент","a.tip.d":"Получи чаевые ×3","a.auto.n":"Само поехало","a.auto.d":"Включи Авто","a.winter.n":"Пережил зиму","a.winter.d":"Дождись весны после зимы","a.year.n":"Целый год","a.year.d":"Проработай полный год (20 дней)",
 "a.warm.n":"Тепло одет","a.warm.d":"Купи куртку, шапку и перчатки","a.r1k.n":"Первая тысяча","a.r1k.d":"Заработай 1000 кр","a.r10k.n":"Десять тысяч","a.r10k.d":"Заработай 10 000 кр","a.lv10.n":"Прокачан","a.lv10.d":"Набери 10 уровней прокачки"},
uk:{brand:"Симулятор кур'єра",
 "ev.k.bonus":"Бонус","bo.t":"Підвищений коефіцієнт!","bo.d":"Компанія доплачує: ×{0} до оплати замовлень на {1} с. Потрібно впіймати стрілку в кольоровій зоні. Чим вищий коефіцієнт, тим вужча зона.","bo.go":"Натисни «Стоп», коли стрілка опиниться в кольоровій зоні. Спроба одна.","bo.start":"Почати","bo.startSub":"×{0} на {1} с","bo.skip":"Пропустити","bo.skipSub":"бонус зникне","bo.stop":"Стоп","bo.win":"Точно в ціль!","bo.winD":"Оплата замовлень ×{0} на {1} с.","bo.lose":"Повз","bo.loseD":"Стрілка не потрапила в зону. Бонусу немає.","bo.ok":"Продовжити","bo.line":"Бонус ×{0}: ще {1} с","bo.end":"Бонус закінчився.",
 "set.voice":"Голоси","tap.rest":"Немає сил: відпочивай","tune.t":"Тюнінг","tune.d":"Дохід +{0}%, втома −{1}%, пальне −{2}%.","tune.next":"Кожен рівень дає −3% до ціни наступного транспорту.","tune.rent":"Тюнінг доступний лише на купленому транспорті.","tune.done":"{0}: тюнінг, рів. {1}.","v.disc":"Знижка за покращення попереднього транспорту",
 "cl.0":"Дякую!","cl.1":"Нарешті!","cl.2":"Вчасно!","cl.3":"Ого, швидко!","cl.4":"Смачно пахне!","cl.thx":"Це вам на чай!","cl.g0":"Довго їхали…","cl.g1":"Могли б і швидше.","cl.g2":"Вже охололо.","cu.0":"Тримайте!","cu.1":"Ваше замовлення!","cu.2":"Смачного!",
 "w.left":"Зношується через {0} дн.",worn:"Старий одяг зносився: купи новий.",
 "ev.k.fine":"Штраф","ev.k.br":"Поломка",
 "ev.fine.park.t":"Неправильне паркування","ev.fine.park.d":"Інспектор знайшов твій транспорт там, де не можна. Штраф виписано.",
 "ev.fine.speed.t":"Перевищення швидкості","ev.fine.speed.d":"Камера на проспекті впіймала тебе. Штраф уже в дорозі.",
 "ev.fine.red.t":"Червоне світло","ev.fine.red.d":"Ти перебіг дорогу на червоне. Патруль поруч.",
 "ev.fine.late.t":"Спізнився із замовленням","ev.fine.late.d":"Клієнт поскаржився в Симулятор кур'єра. Компанія утримує штраф.",
 "ev.br.foot.t":"Порвалось взуття","ev.br.bike.t":"Пробите колесо","ev.br.moped.t":"Заглух двигун","ev.br.car.t":"Відмовив мотор",
 "ev.br.d":"Просто посеред замовлення. Клієнт чекає. Що робиш?",
 "ev.pay":"Сплатити","ev.paySub":"−{0} кр","ev.contest":"Оскаржити","ev.contestSub":"45%: скасують, інакше −{0} кр","ev.ignore":"Не платити","ev.ignoreSub":"дохід −{0}% на {1} дн.",
 "ev.fix":"Полагодити","ev.fixSub":"−{0} кр","ev.new":"Купити нове","ev.newSub":"−{0} кр, {1} дн. без поломок","ev.keep":"Залишити так","ev.keepSub":"дохід −{0}% на {1} дн.",
 "ev.r.paid":"Штраф сплачено: −{0} кр.","ev.r.win":"Штраф скасували!","ev.r.lose":"Оскаржити не вийшло: −{0} кр.","ev.r.ign":"Штраф не сплачено. Дохід тимчасово знижено.","ev.r.fixed":"Полагоджено: −{0} кр.","ev.r.new":"Куплено нове: −{0} кр.","ev.r.kept":"Їдеш як є. Дохід тимчасово знижено.",
 pen:"Штрафний режим: дохід −{0}%, ще {1} дн.",
 "b.happy":"Супер!","b.tired":"Уфф…","b.cold":"Бр-р!","b.hot":"Спека!","b.sad":"Ех…","b.angry":"Тьху!","b.tip":"Ура!",cur:"$",day:"День {0}",
 "tab.city":"Місто","tab.orders":"Замовлення","tab.veh":"Транспорт","tab.up":"Прокачка","tab.wear":"Одяг",
 "menu.title":"Симулятор кур'єра","menu.sub":"Кліккер-симулятор кур'єра","menu.start":"Почати гру","menu.cont":"Продовжити","menu.ach":"Досягнення","menu.set":"Налаштування","menu.open":"Меню","back":"Назад",
 "set.lang":"Мова","set.sound":"Звуки","set.music":"Музика","on":"Увімк.","off":"Вимк.","set.reset":"Почати заново","set.reset2":"Точно стерти прогрес? Натисни ще раз","reset.done":"Гру розпочато заново.",
 "loc.label":"Район","loc.center":"Центр міста","loc.park":"Парк","loc.market":"Ринок","loc.harbor":"Порт","loc.suburb":"Околиця","loc.industry":"Промзона",
 tap:"Доставити замовлення",tapPay:"+{0} кр за рейс",energy:"Сил",tired:"Сили скінчились: кнопку заблоковано, поки кур'єр не відпочине. Прокачай витривалість, щоб відпочинок був коротшим.",rest:"Сили скінчились: Авто працює втричі повільніше й платить удвічі менше, поки кур'єр не відпочине.",
 "st.orders":"Доставлено","st.bag":"У сумці","st.tips":"Чайові",via:"Транспорт: {0}.",viaFuel:"Транспорт: {0}. Пальне за рейс {1} кр.",
 "auto.label":"Авто","auto.lock":"Відкриється після {0} кр заробленого (зараз {1})","auto.on":"Кур'єр возить замовлення сам: рейс кожні {0} с","auto.off":"Увімкни, і кур'єр возитиме замовлення сам",
 dayNum:"день сезону {0} з {1}",fit:"{0}. Екіпірування {1}%.",fitMiss:"{0}. Екіпірування {1}%, бракує: {2}.",
 tip:"Щедрі чайові! Замовлення оплачено втричі.",newSeason:"Новий сезон: {0}. {1}",rentLost:"{0}: нічим платити оренду, транспорт забрали разом із заставою. Знову пішки.",repair:"{0}: поломка, ремонт {1} кр.",dayEnd:"День закінчився. Оренда: −{0} кр",rentStart:"{0}: оренда, {1} кр на день, застава {2} кр.",bought:"{0} тепер твій.",depBack:"Заставу {0} кр повернено.",
 "v.title":"Транспорт","v.income":"Чистий дохід за рейс","v.fuel":"Пальне за рейс","v.speed":"Швидкість","v.tired":"Втома за рейс","v.rent":"Оренда на день","v.dep":"Застава при оренді","v.buy":"Ціна купівлі","v.pay":"Купівля вигідніша за оренду через","v.days":"{0} дн.","v.free":"безкоштовно","v.none":"немає",
 "v.req":"Потрібно:","v.rq.lvl":"рівень {0}","v.rq.total":"заробити {0} кр","v.rq.speed":"швидкість рів. {0}","v.rq.stam":"витривалість рів. {0}","v.rq.bag":"сумка рів. {0}","rentSub":"{0} кр / день · застава {1}",
 "v.riding":"їдеш","v.own":"твій","v.rented":"оренда","b.ride":"Їхати на ньому","b.rent":"Орендувати","b.buy":"Купити","b.buyout":"Викупити","b.ret":"Повернути","b.up":"Покращити","max":"максимум","lvl":"рів. {0} / {1}",
 "w.title":"Одяг","w.note":"Одяг носиться один сезон: коли сезон змінюється, він зношується, і його треба купувати заново. Без потрібного одягу дохід і автодоставка падають на 30% за кожну відсутню річ.","w.fitsOwn":"підходить сезону","w.owned":"куплено","w.need":"потрібна зараз","w.off":"не за сезоном","w.season":"Сезон: {0}.","w.any":"підходить будь-якому сезону","w.shoes":"Рівень {0} / {1}: +{2}% до доходу.",
 "u.title":"Прокачка",
 "a.title":"Досягнення","a.count":"{0} з {1}","a.got":"Досягнення: {0}",
 "s.winter.n":"Зима","s.spring.n":"Весна","s.summer.n":"Літо","s.autumn.n":"Осінь",
 "s.winter.h":"Мороз: потрібні куртка, шапка й рукавички","s.spring.h":"М'яка погода, одяг не потрібен","s.summer.h":"Спека: потрібна легка форма. Замовлень більше, втомлюєшся швидше","s.autumn.h":"Дощі: потрібен дощовик",
 "v.foot.n":"Пішки","v.bike.n":"Велосипед","v.moped.n":"Мопед","v.car.n":"Машина",
 "v.foot.d":"Ноги та впертість. Безкоштовно, але повільно.","v.bike.d":"Бензин не потрібен, замовлення платить у 2,5 раза більше. Потрібні накопичений капітал і застава.","v.moped.d":"Швидко й далеко. Пальне за кожне замовлення, ремонт кожні кілька днів.","v.car.d":"Максимальний дохід. Дуже дорога, з пальним і ремонтом.",
 "c.jacket":"Тепла куртка","c.gloves":"Шапка й рукавички","c.rain":"Дощовик","c.light":"Легка форма","c.shoes":"Взуття",
 "u.speed.n":"Швидкість","u.stam.n":"Витривалість","u.luck.n":"Удача на чайові","u.bag.n":"Сумка","u.disp.n":"Автодоставка",
 "u.speed.d":"Дохід +8% за рівень (зараз +{0}%), кур'єр і авто швидші","u.stam.d":"Запас сил {0}, відпочинок {1} од/с","u.luck.d":"Шанс щедрих чайових (×3): {0}%","u.bag.d":"Замовлень за рейс: {0}, рейс платить ×{1}","u.disp.d":"Рейс у режимі Авто кожні {0} с",
 "a.first.n":"Перше замовлення","a.first.d":"Доставте одне замовлення","a.o100.n":"Сотня замовлень","a.o100.d":"Доставте 100 замовлень","a.o1000.n":"Тисяча замовлень","a.o1000.d":"Доставте 1000 замовлень",
 "a.bike.n":"Сів на велосипед","a.bike.d":"Пересядьте на велосипед","a.moped.n":"Мопед","a.moped.d":"Пересядьте на мопед","a.car.n":"За кермом","a.car.d":"Пересядьте на машину","a.own.n":"Свій транспорт","a.own.d":"Купіть будь-який транспорт назавжди",
 "a.tip.n":"Щедрий клієнт","a.tip.d":"Отримайте чайові ×3","a.auto.n":"Саме поїхало","a.auto.d":"Увімкніть Авто","a.winter.n":"Пережив зиму","a.winter.d":"Дочекайтесь весни після зими","a.year.n":"Цілий рік","a.year.d":"Пропрацюйте повний рік (20 днів)",
 "a.warm.n":"Тепло вдягнений","a.warm.d":"Купіть куртку, шапку й рукавички","a.r1k.n":"Перша тисяча","a.r1k.d":"Заробіть 1000 кр","a.r10k.n":"Десять тисяч","a.r10k.d":"Заробіть 10 000 кр","a.lv10.n":"Прокачаний","a.lv10.d":"Наберіть 10 рівнів прокачки"},
en:{brand:"Courier Simulator",
 "ev.k.bonus":"Bonus","bo.t":"Rate boost!","bo.d":"The company pays extra: ×{0} on orders for {1} s. Catch the arrow in the colored zone. The higher the multiplier, the narrower the zone.","bo.go":"Press Stop when the arrow is inside the colored zone. One try.","bo.start":"Start","bo.startSub":"×{0} for {1} s","bo.skip":"Skip","bo.skipSub":"the bonus is lost","bo.stop":"Stop","bo.win":"Bullseye!","bo.winD":"Order pay ×{0} for {1} s.","bo.lose":"Missed","bo.loseD":"The arrow missed the zone. No bonus.","bo.ok":"Continue","bo.line":"Boost ×{0}: {1} s left","bo.end":"Boost is over.",
 "set.voice":"Voices","tap.rest":"No energy: resting","tune.t":"Tuning","tune.d":"Income +{0}%, tiredness −{1}%, fuel −{2}%.","tune.next":"Each level gives −3% off the next vehicle's price.","tune.rent":"Tuning is only available on a vehicle you own.","tune.done":"{0}: tuned to lv. {1}.","v.disc":"Discount for upgrading the previous ride",
 "cl.0":"Thanks!","cl.1":"Finally!","cl.2":"Right on time!","cl.3":"Wow, that was fast!","cl.4":"Smells great!","cl.thx":"This is for you!","cl.g0":"Took you long…","cl.g1":"You could be faster.","cl.g2":"It's gone cold.","cu.0":"Here you go!","cu.1":"Your order!","cu.2":"Enjoy!",
 "w.left":"Wears out in {0} days",worn:"Last season's clothes are worn out: buy new ones.",
 "ev.k.fine":"Fine","ev.k.br":"Breakdown",
 "ev.fine.park.t":"Illegal parking","ev.fine.park.d":"An inspector found your ride where it shouldn't be. A fine was issued.",
 "ev.fine.speed.t":"Speeding","ev.fine.speed.d":"A camera on the avenue caught you. The fine is on its way.",
 "ev.fine.red.t":"Red light","ev.fine.red.d":"You ran across on red. A patrol saw you.",
 "ev.fine.late.t":"Late delivery","ev.fine.late.d":"The client complained to Courier Simulator. The company deducts a fine.",
 "ev.br.foot.t":"Shoes tore","ev.br.bike.t":"Flat tire","ev.br.moped.t":"Engine stalled","ev.br.car.t":"Engine failure",
 "ev.br.d":"Right in the middle of an order. The client is waiting. What now?",
 "ev.pay":"Pay it","ev.paySub":"−{0} cr","ev.contest":"Contest it","ev.contestSub":"45%: it's cancelled, otherwise −{0} cr","ev.ignore":"Don't pay","ev.ignoreSub":"income −{0}% for {1} days",
 "ev.fix":"Repair","ev.fixSub":"−{0} cr","ev.new":"Buy new","ev.newSub":"−{0} cr, {1} days without breakdowns","ev.keep":"Keep going","ev.keepSub":"income −{0}% for {1} days",
 "ev.r.paid":"Fine paid: −{0} cr.","ev.r.win":"The fine was cancelled!","ev.r.lose":"Contest failed: −{0} cr.","ev.r.ign":"Fine unpaid. Income is temporarily reduced.","ev.r.fixed":"Repaired: −{0} cr.","ev.r.new":"Bought new: −{0} cr.","ev.r.kept":"Riding as is. Income is temporarily reduced.",
 pen:"Penalty: income −{0}%, {1} more days",
 "b.happy":"Great!","b.tired":"Phew…","b.cold":"Brr!","b.hot":"So hot!","b.sad":"Ugh…","b.angry":"Argh!","b.tip":"Yay!",cur:"$",day:"Day {0}",
 "tab.city":"City","tab.orders":"Orders","tab.veh":"Vehicles","tab.up":"Upgrades","tab.wear":"Clothing",
 "menu.title":"Courier Simulator","menu.sub":"A courier clicker","menu.start":"Start game","menu.cont":"Continue","menu.ach":"Achievements","menu.set":"Settings","menu.open":"Menu","back":"Back",
 "set.lang":"Language","set.sound":"Sound","set.music":"Music","on":"On","off":"Off","set.reset":"Start over","set.reset2":"Erase all progress? Tap again","reset.done":"New game started.",
 "loc.label":"District","loc.center":"Downtown","loc.park":"Park","loc.market":"Market","loc.harbor":"Harbor","loc.suburb":"Suburbs","loc.industry":"Industrial zone",
 tap:"Deliver order",tapPay:"+{0} cr per trip",energy:"Energy",tired:"Out of energy: the button is locked until the courier rests. Upgrade stamina for shorter rests.",rest:"Out of energy: Auto runs three times slower and pays half until the courier rests.",
 "st.orders":"Delivered","st.bag":"In bag","st.tips":"Tips",via:"Vehicle: {0}.",viaFuel:"Vehicle: {0}. Fuel per trip {1} cr.",
 "auto.label":"Auto","auto.lock":"Unlocks at {0} cr earned (now {1})","auto.on":"The courier delivers by himself: a trip every {0} s","auto.off":"Turn it on and the courier works by himself",
 dayNum:"season day {0} of {1}",fit:"{0}. Outfit {1}%.",fitMiss:"{0}. Outfit {1}%, missing: {2}.",
 tip:"Generous tip! The order paid triple.",newSeason:"New season: {0}. {1}",rentLost:"{0}: can't pay the rent, vehicle taken back along with the deposit. Walking again.",repair:"{0}: breakdown, repair {1} cr.",dayEnd:"Day over. Rent: −{0} cr",rentStart:"{0}: rented, {1} cr per day, deposit {2} cr.",bought:"{0} is yours now.",depBack:"Deposit of {0} cr returned.",
 "v.title":"Vehicles","v.income":"Net income per trip","v.fuel":"Fuel per trip","v.speed":"Speed","v.tired":"Tiredness per trip","v.rent":"Rent per day","v.dep":"Rental deposit","v.buy":"Purchase price","v.pay":"Buying beats renting after","v.days":"{0} days","v.free":"free","v.none":"none",
 "v.req":"Requires:","v.rq.lvl":"level {0}","v.rq.total":"earn {0} cr","v.rq.speed":"speed lv. {0}","v.rq.stam":"stamina lv. {0}","v.rq.bag":"bag lv. {0}","rentSub":"{0} cr / day · deposit {1}",
 "v.riding":"riding","v.own":"owned","v.rented":"rented","b.ride":"Ride it","b.rent":"Rent","b.buy":"Buy","b.buyout":"Buy out","b.ret":"Return","b.up":"Upgrade","max":"max","lvl":"lv. {0} / {1}",
 "w.title":"Clothing","w.note":"Clothes last one season: when the season changes they wear out and you must buy them again. Without the right clothes, income and auto delivery drop 30% for each missing item.","w.fitsOwn":"fits the season","w.owned":"owned","w.need":"needed now","w.off":"off season","w.season":"Season: {0}.","w.any":"fits any season","w.shoes":"Level {0} / {1}: +{2}% income.",
 "u.title":"Upgrades",
 "a.title":"Achievements","a.count":"{0} of {1}","a.got":"Achievement: {0}",
 "s.winter.n":"Winter","s.spring.n":"Spring","s.summer.n":"Summer","s.autumn.n":"Autumn",
 "s.winter.h":"Freezing: you need a jacket, hat and gloves","s.spring.h":"Mild weather, no special clothing","s.summer.h":"Heat: wear the light uniform. More orders, but you tire faster","s.autumn.h":"Rain: you need a raincoat",
 "v.foot.n":"On foot","v.bike.n":"Bicycle","v.moped.n":"Moped","v.car.n":"Car",
 "v.foot.d":"Legs and stubbornness. Free, but slow.","v.bike.d":"No fuel needed, pays 2.5 times more per order. Needs savings and a deposit.","v.moped.d":"Fast and far. Fuel for every order, repairs every few days.","v.car.d":"Top income. Very expensive, with fuel and repairs.",
 "c.jacket":"Warm jacket","c.gloves":"Hat and gloves","c.rain":"Raincoat","c.light":"Light uniform","c.shoes":"Shoes",
 "u.speed.n":"Speed","u.stam.n":"Stamina","u.luck.n":"Tip luck","u.bag.n":"Bag","u.disp.n":"Autopilot",
 "u.speed.d":"Income +8% per level (now +{0}%), courier and auto are faster","u.stam.d":"Energy pool {0}, recovery {1}/s","u.luck.d":"Chance of generous tips (×3): {0}%","u.bag.d":"Orders per trip: {0}, trip pays ×{1}","u.disp.d":"Auto mode makes a trip every {0} s",
 "a.first.n":"First order","a.first.d":"Deliver one order","a.o100.n":"A hundred orders","a.o100.d":"Deliver 100 orders","a.o1000.n":"A thousand orders","a.o1000.d":"Deliver 1000 orders",
 "a.bike.n":"On two wheels","a.bike.d":"Ride a bicycle","a.moped.n":"Moped rider","a.moped.d":"Ride a moped","a.car.n":"Behind the wheel","a.car.d":"Drive a car","a.own.n":"My own ride","a.own.d":"Buy any vehicle outright",
 "a.tip.n":"Generous client","a.tip.d":"Get a ×3 tip","a.auto.n":"It runs itself","a.auto.d":"Turn on Auto","a.winter.n":"Survived winter","a.winter.d":"Reach spring after winter","a.year.n":"A full year","a.year.d":"Work a full year (20 days)",
 "a.warm.n":"Dressed warm","a.warm.d":"Buy the jacket, hat and gloves","a.r1k.n":"First thousand","a.r1k.d":"Earn 1000 cr","a.r10k.n":"Ten thousand","a.r10k.d":"Earn 10,000 cr","a.lv10.n":"Leveled up","a.lv10.d":"Reach 10 upgrade levels"}
};
var QT={
ru:{"tab.q":"Задания","q.title":"Задания","q.daily":"Ежедневные","q.reset":"Новые задания через {0}. Невзятые награды выдаются сами.","q.season":"Сезонные","q.seasonN":"Прогресс идёт только пока длится нужный сезон, и копится от года к году.","q.hol":"Праздничные","q.noHol":"Сейчас праздничных заданий нет. Ближайшее: {0} ({1}).","q.cal":"Календарь праздников","q.rw":"Награда: {0}","q.claim":"Забрать награду","q.claimed":"Получено","q.prog":"В процессе","q.wait":"Идёт в сезон: {0}","q.done":"Выполнено: {0}","q.got":"Награда: +{0} кр.","q.until":"до {0}",
"pl.orders":"Доставить заказов: {0}","pl.earned":"Заработать: {0} кр.","pl.tips":"Получить чаевые: {0}","pl.auto":"Авто-доставок: {0}","pl.boost":"Попасть в бонус-игре: {0}","pl.ev":"Решить дорожных ситуаций: {0}","pl.up":"Купить улучшений: {0}","pl.locs":"Сменить районов: {0}","pl.days":"Отработать дней: {0}","pl.rain":"Заказов в полной осенней одежде: {0}",
"q.d.days":"Длинная смена","q.d.orders":"Курьерский марафон","q.d.earned":"Копилка","q.d.tips":"Щедрые клиенты","q.d.auto":"Автопилот","q.d.boost":"Меткий глаз","q.d.ev":"Дорожные ситуации","q.d.up":"Прокачка","q.d.locs":"Весь город",
"q.s.winter":"Зимняя вахта","q.s.spring":"Весенняя капель","q.s.summer":"Лето в разгаре","q.s.autumn":"Осенняя слякоть",
"q.h.newyear":"Новогодняя смена","q.h.valentine":"День всех влюблённых","q.h.women":"Восьмое марта","q.h.indep":"День Независимости","q.h.halloween":"Хэллоуин",
"h.newyear.dt":"15 дек – 10 янв","h.valentine.dt":"10–16 февраля","h.women.dt":"5–9 марта","h.indep.dt":"20–28 августа","h.halloween.dt":"25 окт – 2 нояб",
"sk.default":"Стандартный","sk.winter":"Зимний","sk.spring":"Весенний","sk.summer":"Летний","sk.autumn":"Осенний","sk.newyear":"Новогодний","sk.valentine":"Валентинка","sk.women":"Мимоза","sk.indep":"Сине-жёлтый","sk.halloween":"Хэллоуин",
"sk.t":"Скины курьера","sk.note":"Награды за сезонные и праздничные задания. Меняют только внешний вид.","sk.wear":"Надеть","sk.worn":"Надет","sk.have":"Есть","sk.how.season":"Сезонное задание: {0}","sk.how.hol":"Праздничное задание: {0}","sk.got":"Новый скин: {0}!","sk.none":"Без скина",
"v.rq.day":"день игры {0}+","v.rq.orders":"{0} заказов","v.rq.quests":"заданий: {0}"},
uk:{"tab.q":"Завдання","q.title":"Завдання","q.daily":"Щоденні","q.reset":"Нові завдання через {0}. Незабрані нагороди видаються самі.","q.season":"Сезонні","q.seasonN":"Прогрес іде лише поки триває потрібний сезон, і накопичується від року до року.","q.hol":"Святкові","q.noHol":"Зараз святкових завдань немає. Найближче: {0} ({1}).","q.cal":"Календар свят","q.rw":"Нагорода: {0}","q.claim":"Забрати нагороду","q.claimed":"Отримано","q.prog":"У процесі","q.wait":"Іде в сезон: {0}","q.done":"Виконано: {0}","q.got":"Нагорода: +{0} кр.","q.until":"до {0}",
"pl.orders":"Доставити замовлень: {0}","pl.earned":"Заробити: {0} кр.","pl.tips":"Отримати чайові: {0}","pl.auto":"Авто-доставок: {0}","pl.boost":"Влучити в бонус-грі: {0}","pl.ev":"Вирішити дорожніх ситуацій: {0}","pl.up":"Купити покращень: {0}","pl.locs":"Змінити районів: {0}","pl.days":"Відпрацювати днів: {0}","pl.rain":"Замовлень у повному осінньому одязі: {0}",
"q.d.days":"Довга зміна","q.d.orders":"Кур'єрський марафон","q.d.earned":"Скарбничка","q.d.tips":"Щедрі клієнти","q.d.auto":"Автопілот","q.d.boost":"Влучне око","q.d.ev":"Дорожні ситуації","q.d.up":"Прокачка","q.d.locs":"Усе місто",
"q.s.winter":"Зимова варта","q.s.spring":"Весняна крапіль","q.s.summer":"Літо в розпалі","q.s.autumn":"Осіння сльота",
"q.h.newyear":"Новорічна зміна","q.h.valentine":"День закоханих","q.h.women":"Восьме березня","q.h.indep":"День Незалежності","q.h.halloween":"Гелловін",
"h.newyear.dt":"15 груд – 10 січ","h.valentine.dt":"10–16 лютого","h.women.dt":"5–9 березня","h.indep.dt":"20–28 серпня","h.halloween.dt":"25 жовт – 2 лист",
"sk.default":"Стандартний","sk.winter":"Зимовий","sk.spring":"Весняний","sk.summer":"Літній","sk.autumn":"Осінній","sk.newyear":"Новорічний","sk.valentine":"Валентинка","sk.women":"Мімоза","sk.indep":"Жовто-блакитний","sk.halloween":"Гелловін",
"sk.t":"Скіни кур'єра","sk.note":"Нагороди за сезонні та святкові завдання. Змінюють лише вигляд.","sk.wear":"Вдягнути","sk.worn":"Вдягнено","sk.have":"Є","sk.how.season":"Сезонне завдання: {0}","sk.how.hol":"Святкове завдання: {0}","sk.got":"Новий скін: {0}!","sk.none":"Без скіна",
"v.rq.day":"день гри {0}+","v.rq.orders":"{0} замовлень","v.rq.quests":"завдань: {0}"},
en:{"tab.q":"Quests","q.title":"Quests","q.daily":"Daily","q.reset":"New quests in {0}. Unclaimed rewards are paid out automatically.","q.season":"Seasonal","q.seasonN":"Progress counts only while that season lasts, and carries over from year to year.","q.hol":"Holiday","q.noHol":"No holiday quests right now. Next: {0} ({1}).","q.cal":"Holiday calendar","q.rw":"Reward: {0}","q.claim":"Claim reward","q.claimed":"Claimed","q.prog":"In progress","q.wait":"Runs in: {0}","q.done":"Done: {0}","q.got":"Reward: +{0} cr.","q.until":"until {0}",
"pl.orders":"Deliver orders: {0}","pl.earned":"Earn: {0} cr.","pl.tips":"Get tips: {0}","pl.auto":"Auto deliveries: {0}","pl.boost":"Hit the bonus game: {0}","pl.ev":"Handle road incidents: {0}","pl.up":"Buy upgrades: {0}","pl.locs":"Change districts: {0}","pl.days":"Work days: {0}","pl.rain":"Orders in full autumn gear: {0}",
"q.d.days":"Long shift","q.d.orders":"Courier marathon","q.d.earned":"Piggy bank","q.d.tips":"Generous clients","q.d.auto":"Autopilot","q.d.boost":"Sharp eye","q.d.ev":"Road trouble","q.d.up":"Power up","q.d.locs":"Whole city",
"q.s.winter":"Winter watch","q.s.spring":"Spring thaw","q.s.summer":"Peak summer","q.s.autumn":"Autumn slush",
"q.h.newyear":"New Year shift","q.h.valentine":"Valentine's Day","q.h.women":"March 8","q.h.indep":"Independence Day","q.h.halloween":"Halloween",
"h.newyear.dt":"Dec 15 – Jan 10","h.valentine.dt":"Feb 10–16","h.women.dt":"Mar 5–9","h.indep.dt":"Aug 20–28","h.halloween.dt":"Oct 25 – Nov 2",
"sk.default":"Standard","sk.winter":"Winter","sk.spring":"Spring","sk.summer":"Summer","sk.autumn":"Autumn","sk.newyear":"New Year","sk.valentine":"Valentine","sk.women":"Mimosa","sk.indep":"Blue and yellow","sk.halloween":"Halloween",
"sk.t":"Courier skins","sk.note":"Rewards for seasonal and holiday quests. Cosmetic only.","sk.wear":"Wear","sk.worn":"Worn","sk.have":"Owned","sk.how.season":"Seasonal quest: {0}","sk.how.hol":"Holiday quest: {0}","sk.got":"New skin: {0}!","sk.none":"No skin",
"v.rq.day":"game day {0}+","v.rq.orders":"{0} orders","v.rq.quests":"quests: {0}"}};
["ru","uk","en"].forEach(function(l){Object.assign(D[l],QT[l])});
var GT={
ru:{"g.t": "Снаряжение под погоду", "g.note": "Покупается один раз и не изнашивается, но работает только в свой сезон. Покупать можно заранее.", "g.on": "Снаряжение: {0}", "g.season": "Для сезона: {0}", "g.veh": "только на транспорте", "g.now": "сейчас сезон", "g.got": "Куплено: {0}", "g.e.inc": "+{0}% к доходу", "g.e.en": "−{0}% усталости", "g.e.tip": "+{0}% к шансу чаевых", "g.e.spd": "+{0}% к скорости авто", "g.grips.n": "Ручки с подогревом", "g.muffs.n": "Муфты на руль", "g.thermo.n": "Термосумка с подогревом", "g.fender.n": "Брызговики", "g.mount.n": "Держатель телефона", "g.vest.n": "Светоотражающий жилет", "g.cool.n": "Охлаждающий жилет", "g.glasses.n": "Солнцезащитные очки", "g.cooler.n": "Сумка-холодильник", "g.cover.n": "Водонепроницаемый чехол на сумку", "g.phone.n": "Влагозащитный чехол для телефона", "g.lamp.n": "Фара и фонарь"},
uk:{"g.t": "Спорядження під погоду", "g.note": "Купується один раз і не зношується, але працює лише у свій сезон. Купувати можна заздалегідь.", "g.on": "Спорядження: {0}", "g.season": "Для сезону: {0}", "g.veh": "лише на транспорті", "g.now": "зараз сезон", "g.got": "Куплено: {0}", "g.e.inc": "+{0}% до доходу", "g.e.en": "−{0}% втоми", "g.e.tip": "+{0}% до шансу чайових", "g.e.spd": "+{0}% до швидкості авто", "g.grips.n": "Ручки з підігрівом", "g.muffs.n": "Муфти на кермо", "g.thermo.n": "Термосумка з підігрівом", "g.fender.n": "Бризковики", "g.mount.n": "Тримач телефона", "g.vest.n": "Світловідбивний жилет", "g.cool.n": "Охолоджувальний жилет", "g.glasses.n": "Сонцезахисні окуляри", "g.cooler.n": "Сумка-холодильник", "g.cover.n": "Водонепроникний чохол на сумку", "g.phone.n": "Вологозахисний чохол для телефона", "g.lamp.n": "Фара й ліхтар"},
en:{"g.t": "Weather gear", "g.note": "Bought once and never wears out, but works only in its own season. You can buy ahead.", "g.on": "Gear: {0}", "g.season": "For: {0}", "g.veh": "vehicle only", "g.now": "in season", "g.got": "Bought: {0}", "g.e.inc": "+{0}% income", "g.e.en": "−{0}% tiredness", "g.e.tip": "+{0}% tip chance", "g.e.spd": "+{0}% auto speed", "g.grips.n": "Heated grips", "g.muffs.n": "Handlebar muffs", "g.thermo.n": "Heated delivery bag", "g.fender.n": "Mudguards", "g.mount.n": "Phone mount", "g.vest.n": "Reflective vest", "g.cool.n": "Cooling vest", "g.glasses.n": "Sunglasses", "g.cooler.n": "Cooler bag", "g.cover.n": "Waterproof bag cover", "g.phone.n": "Rain-proof phone case", "g.lamp.n": "Headlamp and light"}
};
["ru","uk","en"].forEach(function(l){Object.assign(D[l],GT[l])});
var CT={
ru:{"cl.late.t": "Где мой заказ?", "cl.late.d": "Клиент звонит: заказ опаздывает, и он требует объяснений.", "cl.addr.t": "Не тот подъезд", "cl.addr.d": "Клиент указал неверный подъезд и теперь кричит, что курьер не приехал.", "cl.cold.t": "Остыл заказ", "cl.cold.d": "Клиент уверен, что еда пришла холодной, и просит скидку.", "cl.door.t": "Не открывает дверь", "cl.door.d": "Ты стоял под дверью, а теперь клиент перезванивает злой и говорит, что никого не было.", "cl.wrong.t": "Не тот заказ", "cl.wrong.d": "На кухне перепутали пакеты. Клиент грозится написать жалобу.", "cl.rude.t": "Хамит в трубку", "cl.rude.d": "Клиент орёт и требует извиниться перед всем двором.", "cl.dog.t": "Собака порвала пакет", "cl.dog.d": "Пакет у подъезда повредила собака. Клиент недоволен.", "cl.refund.t": "Требует вернуть деньги", "cl.refund.d": "Клиент хочет возврат и грозит написать в поддержку.", "ev.k.call": "Звонок клиента", "cl.in": "Входящий звонок · клиент", "cl.a": "Извиниться и компенсировать", "cl.b": "Спокойно объяснить", "cl.c": "Бросить трубку", "cl.h.hi": "почти наверняка", "cl.h.mid": "скорее получится", "cl.h.fifty": "50 на 50", "cl.h.lo": "вряд ли", "cl.h.no": "почти без шансов", "cl.ok": "Вопрос решён", "cl.okD": "Клиент успокоился. Жалобы не будет.", "cl.tip": "Он ещё оставил {0} кр. на чай.", "cl.bad": "Клиент написал в поддержку", "cl.badD": "Оформлена жалоба. Штраф {0} кр. Жалоб: {1} из 3. Каждые 6 дней одна жалоба снимается.", "cl.fired": "Вас уволили", "cl.firedD": "Три жалобы: аккаунт заблокирован. Вы теряете 25% денег, а ближайшие 5 дней заказы оплачиваются вдвое хуже. Жалоб теперь 1.", "cl.strikes": "Жалобы в поддержку: {0} из 3. На третьей вас уволят."},
uk:{"cl.late.t": "Де моє замовлення?", "cl.late.d": "Клієнт дзвонить: замовлення запізнюється, і він вимагає пояснень.", "cl.addr.t": "Не той під'їзд", "cl.addr.d": "Клієнт вказав неправильний під'їзд і тепер кричить, що кур'єр не приїхав.", "cl.cold.t": "Охолов заказ", "cl.cold.d": "Клієнт певен, що їжа прийшла холодною, і просить знижку.", "cl.door.t": "Не відчиняє двері", "cl.door.d": "Ти стояв під дверима, а тепер клієнт передзвонює злий і каже, що нікого не було.", "cl.wrong.t": "Не те замовлення", "cl.wrong.d": "На кухні переплутали пакети. Клієнт погрожує написати скаргу.", "cl.rude.t": "Грубіянить", "cl.rude.d": "Клієнт кричить і вимагає вибачитися перед усім двором.", "cl.dog.t": "Собака порвала пакет", "cl.dog.d": "Пакет біля під'їзду пошкодив собака. Клієнт незадоволений.", "cl.refund.t": "Вимагає повернути гроші", "cl.refund.d": "Клієнт хоче повернення і погрожує написати в підтримку.", "ev.k.call": "Дзвінок клієнта", "cl.in": "Вхідний дзвінок · клієнт", "cl.a": "Вибачитися й компенсувати", "cl.b": "Спокійно пояснити", "cl.c": "Кинути слухавку", "cl.h.hi": "майже напевно", "cl.h.mid": "радше вийде", "cl.h.fifty": "50 на 50", "cl.h.lo": "навряд чи", "cl.h.no": "майже без шансів", "cl.ok": "Питання вирішено", "cl.okD": "Клієнт заспокоївся. Скарги не буде.", "cl.tip": "Він ще залишив {0} кр. на чай.", "cl.bad": "Клієнт написав у підтримку", "cl.badD": "Оформлено скаргу. Штраф {0} кр. Скарг: {1} з 3. Кожні 6 днів одну скаргу знімають.", "cl.fired": "Вас звільнили", "cl.firedD": "Три скарги: акаунт заблоковано. Ви втрачаєте 25% грошей, а найближчі 5 днів замовлення оплачуються вдвічі гірше. Скарг тепер 1.", "cl.strikes": "Скарги в підтримку: {0} з 3. На третій вас звільнять."},
en:{"cl.late.t": "Where is my order?", "cl.late.d": "The client calls: the order is late and they want answers.", "cl.addr.t": "Wrong entrance", "cl.addr.d": "The client gave the wrong entrance and now shouts that the courier never came.", "cl.cold.t": "Cold food", "cl.cold.d": "The client is sure the food arrived cold and wants a discount.", "cl.door.t": "Won't open the door", "cl.door.d": "You waited at the door, and now the client calls back angry, saying nobody came.", "cl.wrong.t": "Wrong order", "cl.wrong.d": "The kitchen mixed up the bags. The client threatens to file a complaint.", "cl.rude.t": "Shouting rudely", "cl.rude.d": "The client yells and demands an apology in front of the whole yard.", "cl.dog.t": "Dog tore the bag", "cl.dog.d": "A dog damaged the bag by the entrance. The client is upset.", "cl.refund.t": "Demands a refund", "cl.refund.d": "The client wants a refund and threatens to write to support.", "ev.k.call": "Client call", "cl.in": "Incoming call · client", "cl.a": "Apologize and compensate", "cl.b": "Calmly explain", "cl.c": "Hang up", "cl.h.hi": "almost sure", "cl.h.mid": "likely", "cl.h.fifty": "50/50", "cl.h.lo": "unlikely", "cl.h.no": "hardly any chance", "cl.ok": "Sorted out", "cl.okD": "The client calmed down. No complaint.", "cl.tip": "They even left {0} cr. as a tip.", "cl.bad": "The client wrote to support", "cl.badD": "A complaint was filed. Fine {0} cr. Complaints: {1} of 3. One complaint clears every 6 days.", "cl.fired": "You are fired", "cl.firedD": "Three complaints: account blocked. You lose 25% of your money, and for the next 5 days orders pay half as much. Complaints reset to 1.", "cl.strikes": "Support complaints: {0} of 3. The third gets you fired."}
};
["ru","uk","en"].forEach(function(l){Object.assign(D[l],CT[l])});
D.ru["don.btn"]="Поддержать звёздами";D.uk["don.btn"]="Підтримати зірками";D.en["don.btn"]="Support with Stars";
var LOC={ru:"ru-RU",uk:"uk-UA",en:"en-US"};

var SEASONS=[{id:"winter",temp:-8},{id:"spring",temp:9},{id:"summer",temp:29},{id:"autumn",temp:4}];
(function(){var T={
ru:["Электросамокат","Мопед","Бензиновый скутер","Села батарея","заказ","сразу"],
uk:["Електросамокат","Мопед","Бензиновий скутер","Сіла батарея","замовл.","одразу"],
en:["E-scooter","Moped","Petrol scooter","Battery died","orders","at once"]};
for(var l in T){var a=T[l],d=D[l];d["v.escooter.n"]=a[0];d["v.moped.n"]=a[2];d["ev.br.escooter.t"]=a[3];
[["bike",2],["escooter",6],["moped",13],["car",25]].forEach(function(p){d["v."+p[0]+".d"]="+"+p[1]+" "+a[4]+" "+a[5]+"."})}})();
(function(){var N={
ru:{rollers:["Ролики","Дешёвые первые колёса. Зимой почти бесполезны.","Отлетело колесо"],ebike:["Электровелосипед","Меньше усталости, +4 заказа сразу.","Отключился мотор"],cargo:["Грузовой велосипед","Не быстрый, зато +10 заказов сразу.","Треснула грузовая платформа"],van:["Фургон","Крупные заказы. Много топлива.","Отказала коробка передач"],drone:["Дрон","Доставляет сам с воздуха. Не любит непогоду.","Дрон совершил жёсткую посадку"]},
uk:{rollers:["Ролики","Дешеві перші колеса. Взимку майже марні.","Відлетіло колесо"],ebike:["Електровелосипед","Менше втоми, +4 замовлення одразу.","Вимкнувся мотор"],cargo:["Вантажний велосипед","Не швидкий, зате +10 замовлень одразу.","Тріснула вантажна платформа"],van:["Фургон","Великі замовлення. Багато пального.","Відмовила коробка передач"],drone:["Дрон","Доставляє сам з повітря. Не любить негоду.","Дрон жорстко приземлився"]},
en:{rollers:["Roller skates","Cheap first wheels. Nearly useless in winter.","A wheel came off"],ebike:["E-bike","Less tiredness, +4 orders at once.","The motor cut out"],cargo:["Cargo bike","Not fast, but +10 orders at once.","The cargo deck cracked"],van:["Van","Big orders. Burns a lot of fuel.","The gearbox failed"],drone:["Drone","Delivers from the air. Hates bad weather.","The drone made a hard landing"]}};
for(var l in N)for(var k in N[l]){D[l]["v."+k+".n"]=N[l][k][0];D[l]["v."+k+".d"]=N[l][k][1];D[l]["ev.br."+k+".t"]=N[l][k][2]}})();
var VEH=[
 {id:"foot",base:2,fuel:0,rent:0,buy:0,dep:0,spd:1,en:1,bonus:0,req:null},
 {id:"rollers",base:3.5,fuel:0,rent:20,buy:3500,dep:150,spd:1.2,en:0.85,bonus:1,req:null},
 {id:"bike",base:6,fuel:0,rent:50,buy:12000,dep:480,spd:1.5,en:0.7,bonus:2,req:{lvl:2}},
 {id:"ebike",base:9,fuel:0,rent:300,buy:70000,dep:1500,spd:1.7,en:0.62,bonus:4,req:{lvl:3}},
 {id:"escooter",base:14,fuel:0,rent:800,buy:240000,dep:3600,spd:1.9,en:0.55,bonus:6,req:{lvl:4}},
 {id:"cargo",base:19,fuel:0,rent:1200,buy:650000,dep:9000,spd:1.6,en:0.6,bonus:10,req:{lvl:5}},
 {id:"moped",base:28,fuel:1.8,rent:1800,buy:1500000,dep:18000,spd:2.4,en:0.4,bonus:13,req:{lvl:6}},
 {id:"car",base:52,fuel:6,rent:12000,buy:12000000,dep:120000,spd:3,en:0.3,bonus:25,req:{lvl:7}},
 {id:"van",base:95,fuel:12,rent:60000,buy:80000000,dep:600000,spd:2.6,en:0.3,bonus:40,req:{lvl:8}},
 {id:"drone",base:160,fuel:0,rent:300000,buy:300000000,dep:3000000,spd:3.2,en:0.15,bonus:20,req:{lvl:9}}];
var CLOTH=[{id:"jacket",cost:900,season:"winter"},{id:"gloves",cost:550,season:"winter"},{id:"rain",cost:750,season:"autumn"},{id:"light",cost:450,season:"summer"}];
function clothCost(c){return Math.round(c.cost*(1+0.25*Math.floor((S.day-1)/20))/10)*10}
var TMAX=10,TUNE={bike:1800,escooter:7500,moped:18000,car:120000,rollers:900,ebike:4500,cargo:12000,van:600000,drone:2500000};
function vl(id){return (S.vlv&&S.vlv[id])||0}
function tcost(id){return Math.round(TUNE[id]*Math.pow(1.5,vl(id)))}
function disc(id){var n=id==="bike"?S.lv.shoes:id==="escooter"?vl("bike"):id==="moped"?vl("escooter"):id==="car"?vl("moped"):0;return Math.min(0.3,n*0.03)}
var _disc=disc;disc=function(id){var m={rollers:S.lv.shoes,ebike:vl("bike"),cargo:vl("escooter"),van:vl("car"),drone:vl("van")};return id in m?Math.min(0.3,m[id]*0.03):_disc(id)};
function vp(v){var k=1-disc(v.id);return {rent:Math.round(v.rent*k),dep:Math.round(v.dep*k),buy:Math.round(v.buy*k)}}
var UP=[{id:"speed",base:480,g:1.49,max:30},{id:"stam",base:420,g:1.44,max:25},{id:"luck",base:600,g:1.54,max:10},{id:"bag",base:720,g:1.54,max:8},{id:"disp",base:1500,g:1.54,max:20}];
var SHOES={id:"shoes",base:180,g:1.64,max:6};
var AUTO_UNLOCK=50;

function lvSum(){var s=0;for(var k in S.lv)s+=S.lv[k];return s}
var ACH=[
 ["first",function(){return S.orders>=1}],["o100",function(){return S.orders>=100}],["o1000",function(){return S.orders>=1000}],
 ["bike",function(){return S.f.bike}],["moped",function(){return S.f.moped}],["car",function(){return S.f.car}],
 ["own",function(){return S.veh.bike==="own"||S.veh.escooter==="own"||S.veh.moped==="own"||S.veh.car==="own"||["rollers","ebike","cargo","van","drone"].some(function(k){return S.veh[k]==="own"})}],
 ["tip",function(){return S.f.tip}],["auto",function(){return S.f.auto}],["winter",function(){return S.f.winter}],["year",function(){return S.day>=21}],
 ["warm",function(){return S.f.warm}],["r1k",function(){return S.total>=1000}],["r10k",function(){return S.total>=10000}],["lv10",function(){return lvSum()>=10}]];

/* ---------- Состояние ---------- */
function detect(){var w=window.Telegram&&window.Telegram.WebApp,u=w&&w.initDataUnsafe&&w.initDataUnsafe.user,l=String(u&&u.language_code||navigator.language||"").slice(0,2);return l==="uk"||l==="ru"?l:"en"}
function fresh(){return {money:0,total:0,orders:0,day:1,dayT:0,si:1,cur:"foot",energy:30,tab:"orders",auto:false,autoT:0,lang:detect(),sound:true,music:true,
  veh:{foot:"own",rollers:null,ebike:null,cargo:null,van:null,drone:null,bike:null,escooter:null,moped:null,car:null},dep:{},clothes:{},lv:{speed:0,stam:0,luck:0,bag:0,shoes:0,disp:0},ach:{},f:{},pen:null,fresh:0,exh:false,boost:null,voice:true,vlv:{rollers:0,ebike:0,cargo:0,van:0,drone:0,bike:0,escooter:0,moped:0,car:0},started:false,strikes:0,gear:{},q:null,qh:{},qDone:0,skins:{default:true},skin:"default",x:{n:0,col:[],pet:"",pets:[],room:[]}}}
var S=fresh();
try{var raw=localStorage.getItem(KEY);if(raw){var p=JSON.parse(raw);
  S=Object.assign(fresh(),p);S.veh=Object.assign(fresh().veh,p.veh||{});S.lv=Object.assign(fresh().lv,p.lv||{});S.clothes=p.clothes||{};S.ach=p.ach||{};S.f=p.f||{};S.dep=p.dep||{};S.vlv=Object.assign(fresh().vlv,p.vlv||{});S.skins=Object.assign({default:true},p.skins||{});S.qh=p.qh||{};S.gear=p.gear||{};S.x=Object.assign(fresh().x,p.x||{});
  if(!D[S.lang]||!S.langPick)S.lang=detect()}}catch(e){}
["money","total","orders","day","dayT","energy"].forEach(function(k){var n=Number(S[k]);S[k]=isFinite(n)&&n>=0?n:fresh()[k]});if(S.day<1)S.day=1;S.si=realSi();
if(!VEH.some(function(v){return v.id===S.cur})||!S.veh[S.cur])S.cur="foot";
var screen="menu",locIdx=0,locT=0;

function $(id){return document.getElementById(id)}
window.__wipe=function(done){save=function(){};cloudPush=function(){};try{localStorage.removeItem(KEY)}catch(e){}
  if(!CS){done();return}
  CS.getKeys(function(err,k){if(err)return;if(!k||!k.length){done();return}CS.removeItems(k,function(e){if(!e)done()})})};
window.__adm={
  stats:function(){return{money:Math.floor(S.money),total:Math.floor(S.total),orders:Math.floor(S.orders),day:S.day,energy:Math.floor(S.energy)}},
  apply:function(ops){var n=0;(ops||[]).forEach(function(o){if(o.id<=(S.adm||0))return;
      if(["money","orders","energy","day"].indexOf(o.field)<0)return;
      S[o.field]=Math.max(o.field==="day"?1:0,o.mode==="set"?o.value:(Number(S[o.field])||0)+o.value);
      if(o.field==="money"&&o.value>0&&o.mode==="add")S.total+=o.value;S.adm=o.id;n++});
    if(n){save();cloudPush();if(typeof renderTab==="function")try{renderTab()}catch(e){}}
    return S.adm||0}};
var CW=window.Telegram&&window.Telegram.WebApp,CS=CW&&CW.initData&&CW.isVersionAtLeast&&CW.isVersionAtLeast("6.9")?CW.CloudStorage:null,cloudOK=false,cloudLast="",localTs=0,hadLocal=false;
try{var r0=localStorage.getItem(KEY);if(r0){hadLocal=true;localTs=JSON.parse(r0).ts||0}}catch(e){}
function save(){S.ts=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function cloudPush(){if(!CS||!cloudOK)return;var j=JSON.stringify(S);if(j===cloudLast)return;var slot=Math.floor(Date.now()/1000)%2?"a":"b",n=Math.ceil(j.length/4000),left=n,ts=S.ts||Date.now();
  if(cloudSlot===slot)slot=slot==="a"?"b":"a";
  for(var i=0;i<n;i++)CS.setItem(slot+i,j.slice(i*4000,(i+1)*4000),function(err,ok){if(err||!ok)return;if(--left===0)CS.setItem("meta",JSON.stringify({s:slot,n:n,ts:ts}),function(e2){if(!e2){cloudSlot=slot;cloudLast=j}})})}
var cloudSlot="";
function cloudPull(){if(!CS)return;CS.getItem("meta",function(err,v){if(err)return;if(!v){cloudOK=true;return}
  var m;try{m=JSON.parse(v)}catch(e){cloudOK=true;return}cloudSlot=m.s;
  if(hadLocal&&m.ts<=localTs){cloudOK=true;return}
  var keys=[];for(var i=0;i<m.n;i++)keys.push(m.s+i);
  CS.getItems(keys,function(e2,o){if(e2)return;var j=keys.map(function(k){return o[k]}).join("");try{JSON.parse(j);localStorage.setItem(KEY,j)}catch(e){return}save=function(){};location.reload()})})}
setTimeout(cloudPull,0);setInterval(cloudPush,30000);
document.addEventListener("visibilitychange",function(){if(document.hidden){save();cloudPush()}});
function t(k,a){var s=(D[S.lang]&&D[S.lang][k])||D.ru[k]||k;s=s.replace(/(\{\d\}|\d) ?(?:кр|cr)\.?(?![a-zа-яіїєё])/g,"$1 $$");if(a)for(var i=0;i<a.length;i++)s=s.split("{"+i+"}").join(a[i]);return s}
function fmt(n){return Math.floor(n).toLocaleString(LOC[S.lang])}
function shortSum(n){
  if(n<1e6)return fmt(n);
  var u=S.lang==="en"?["M","B","T"]:["млн","млрд","трлн"],i=n>=1e12?2:n>=1e9?1:0,v=n/Math.pow(1000,i+2);
  var k=v<10?100:v<100?10:1;
  return (Math.floor(v*k)/k).toLocaleString(LOC[S.lang])+" "+u[i];
}
function fmtD(n){return n<10?n.toLocaleString(LOC[S.lang],{minimumFractionDigits:1,maximumFractionDigits:1}):fmt(n)}
function dec(n,d){return n.toLocaleString(LOC[S.lang],{minimumFractionDigits:d,maximumFractionDigits:d})}
function cost(u,l){return Math.round(2*u.base*Math.pow(u.g,l))}
function season(){return SEASONS[S.si]}
function gameDate(){if(!S.base){var n=new Date();n.setHours(12,0,0,0);n.setDate(n.getDate()-(S.day-1));S.base=n.getTime()}
var d=new Date(S.base);d.setDate(d.getDate()+S.day-1);return d}
function realSi(){return Math.floor(((gameDate().getMonth()+1)%12)/3)}
function seasonLeft(){var d=gameDate(),si=realSi(),k=0,x;do{k++;x=new Date(d);x.setDate(d.getDate()+k)}while(k<120&&Math.floor(((x.getMonth()+1)%12)/3)===si);return k}
function syncSeason(){var n=realSi();if(S.si===n)return;if(S.si===0)S.f.winter=true;S.si=n;var had=Object.keys(S.clothes).length;S.clothes={};
if(had)say(t("newSeason",[t("s."+season().id+".n"),t("s."+season().id+".h")])+" "+t("worn"),false,4600)}
function vById(id){return VEH.filter(function(v){return v.id===id})[0]}
function vehicle(){return vById(S.cur)}
function missing(){return CLOTH.filter(function(c){return c.season===season().id&&!S.clothes[c.id]})}
var LVLS=[1000,2500,5000,10000,20000,35000,50000,75000,100000];
var CHL=[[40,3],[150,10],[400,30],[800,60]],CHCD=10*60000;
function chWait(){return Math.max(0,(S.chCd||0)-Date.now())}
function chWaitText(){return L3("Пауза ","Пауза ","Wait ")+fmtT(chWait())}
function lvl(){var n=0;while(n<LVLS.length&&S.orders>=LVLS[n])n++;return n}
function lvlText(){var n=lvl();return X("lv_a",[n+1,n*10])+" "+(n<LVLS.length?X("lv_next",[fmt(LVLS[n]-S.orders)]):X("lv_max"))}
function lvlPct(){var n=lvl(),a=n?LVLS[n-1]:0;return n<LVLS.length?(S.orders-a)/(LVLS[n]-a)*100:100}
function chText(){var c=S.ch;if(!c)return "";return X("ch_left",[fmt(Math.min(c.tg,(S.taps||0)-c.from)),fmt(c.tg),fmtT(c.end-Date.now())])}
function chCheck(){var c=S.ch;if(!c)return;
  if(!c.tap){S.ch=null;save();return}
  if((S.taps||0)-c.from>=c.tg){S.money+=c.rw;S.total+=c.rw;S.ch=null;S.chCd=Date.now()+CHCD;if(S.tab==="q"&&!screen)setTimeout(renderTab,0);say(X("ch_win",[fmt(c.rw)]),false,4000);snd("ach")}
  else if(Date.now()>=c.end){S.ch=null;S.chCd=Date.now()+CHCD;if(S.tab==="q"&&!screen)setTimeout(renderTab,0);say(S.lang==="uk"?"Час вийшов. Спробуй ще":S.lang==="en"?"Time is up. Try again":"Время вышло. Попробуй ещё раз",true,4000);snd("bad")}
  else return;
  save();if(S.tab==="q"&&!screen)renderTab()}
function chStart(i){if(S.ch||chWait())return;var c=CHL[i];S.ch={tap:1,tg:c[0],from:S.taps||0,end:Date.now()+c[1]*60000,rw:r10(netNow()*c[0]*0.5,10)};save();renderTab()}
function lvlHTML(){return '<div class="card"><div id="lvlText">'+lvlText()+'</div><div class="bar"><i id="lvlBar" style="width:'+lvlPct()+'%"></i></div><div class="where" id="chLine">'+chText()+'</div></div>'}
function chHTML(){var h='<div class="qh">'+X("ch_title")+'</div><div class="list">';
  CHL.forEach(function(c,i){var on=S.ch&&S.ch.tg===c[0],rw=on?S.ch.rw:r10(netNow()*c[0]*0.5,10);
    h+='<div class="card"><div class="top"><h3>'+X("ch_item",[fmt(c[0]),c[1]])+'</h3><span class="pill">+'+fmt(rw)+'</span></div>'+(on?'<div class="where" id="chNow">'+chText()+'</div>':'<div class="btns"><button class="b main" data-act="ch:'+i+'"'+(S.ch||chWait()?' disabled':'')+'>'+(chWait()?chWaitText():X("ch_start"))+'</button></div>')+'</div>'});
  return h+'</div>'}
var CITIES=[{id:"talin",need:0,n:"Верхний Талин",price:0,m:1,x:28,y:22},{id:"kyiv",need:2000,n:"Киев",price:500000,m:1.1,lo:25,hi:30,x:70,y:38},{id:"odesa",need:6000,n:"Одесса",price:1500000,m:1.2,lo:30,hi:35,x:62,y:74},{id:"ny",need:50000,n:"Нью-Йорк",price:30000000,m:1.35,lo:35,hi:40,x:14,y:60},{id:"spb",need:12000,n:"Санкт-Петербург",price:4000000,m:1.25,lo:30,hi:35},{id:"msk",need:25000,n:"Москва",price:10000000,m:1.3,lo:35,hi:40}];
var GEO={talin:[59.44,24.75],kyiv:[50.45,30.52],odesa:[46.48,30.73],ny:[40.71,-74.01],spb:[59.94,30.31],msk:[55.76,37.62]};
function city(){return CITIES.filter(function(c){return c.id===S.city})[0]||CITIES[0]}
function cityClick(i){var c=CITIES[i];S.cities=S.cities||{};if(c.price&&!S.cities[c.id]){if(needLeft(c)||S.money<c.price)return;S.money-=c.price;S.cities[c.id]=1;snd("buy");goalSkins()}S.city=c.id;S.cityN=0;save();renderScreen()}
function needLeft(c){return Math.max(0,c.need-(S.taps||0))}
function cityOrders(n){var c=city();if(!c.hi)return;S.cityN=(S.cityN||0)+n;while(S.cityN>=100){S.cityN-=100;var b=rndN(c.lo,c.hi);S.money+=b;S.total+=b;say(X("city_bonus",[cn(c),b]))}}
function head(title){return '<div class="sbar"><h2 style="margin:0">'+title+'</h2><button class="b plain" style="flex:none;min-width:96px" data-act="start">'+X("back")+'</button></div>'}
var CLOOK={talin:["#00a082","🏘️"],kyiv:["#3f9e4d","🌰"],odesa:["#1598b8","⚓"],waw:["#d63f5c","🏰"],ber:["#b8860b","🚲"],spb:["#5b74a8","🌉"],rom:["#c96a2b","🏛️"],msk:["#b92f38","⭐"],par:["#4a5fc4","🥐"],ny:["#27375f","🗽"],lon:["#8e2630","🎡"]};
function cbar(label,val,max){var k=Math.min(1,max?val/max:1);return '<div class="cprog'+(k>=1?" ok":"")+'"><div><span>'+label+'</span><b>'+(k>=1?"✓":fmt(val)+" / "+fmt(max))+'</b></div><i><u style="width:'+Math.floor(k*100)+'%"></u></i></div>'}
function mapHTML(){
  var owns=function(c){return !c.price||!!(S.cities&&S.cities[c.id])},n=CITIES.filter(owns).length;
  var h=head(X("map"))+'<div class="btns"><button class="b main" data-act="screen:top">🏆 '+X("top")+'</button></div><div class="card csum"><div><span>'+X("money")+'</span><b>'+fmt(S.money)+' $</b></div><div><span>'+L3("Открыто городов","Відкрито міст","Cities unlocked")+'</span><b>'+n+' / '+CITIES.length+'</b></div><div id="haulNow">'+haulText()+'</div></div><div id="map"></div><div class="btns"><button class="b plain" data-act="view:eu">'+X("eu")+'</button><button class="b plain" data-act="view:world">'+X("world")+'</button><button class="b plain" data-act="zoom:in">+</button><button class="b plain" data-act="zoom:out">−</button></div><div class="list">';
  CITIES.map(function(c,i){return [c,i]}).sort(function(a,b){return a[0].price-b[0].price}).forEach(function(q){
    var c=q[0],i=q[1],own=owns(c),here=city()===c,need=needLeft(c),look=CLOOK[c.id],can=!own&&!need&&S.money>=c.price;
    var sub=(c.hi?'+'+Math.round((c.m-1)*100)+'% '+L3("к оплате","до оплати","pay"):L3("Стартовый город","Стартове місто","Home city"));
    if(!own&&!can)sub=need?L3("Ещё ","Ще ","Need ")+fmt(need)+L3(" доставок"," доставок"," more deliveries"):L3("Не хватает ","Не вистачає ","Short ")+fmt(c.price-Math.floor(S.money))+" $";
    var pct=own?100:Math.floor(100*Math.min(c.need?(S.taps||0)/c.need:1,c.price?S.money/c.price:1,1));
    var btn=here?'<span class="chere">📍 '+X("here")+'</span>':'<button class="cbuy'+(own?' go':'')+'" data-act="city:'+i+'"'+(own||can?'':' disabled')+'>'+(own?L3("Поехать","Поїхати","Go"):(can?'':'🔒 ')+fmt(c.price)+' $')+'</button>';
    var haul=here?'':'<button class="chaul" data-act="haul:'+i+'"'+(S.haul?' disabled':'')+' aria-label="'+L3("Дальний рейс","Далекий рейс","Long haul")+'">🚚 +'+fmt(haulInfo(c.id).rw)+' $ · '+fmtT(haulInfo(c.id).sec*1000)+'</button>';
    var A=window.__ART||{},art=A[c.id]?'<g stroke="#4a3b35" stroke-width=".8">'+A[c.id]+'</g>':'<g fill="'+look[0]+'">'+LM[c.id]+'</g>';
    h+='<div class="crow'+(here?' here':'')+'" style="--cc:'+look[0]+'"><svg viewBox="0 0 90 62" aria-hidden="true">'+art+'</svg><div class="cin"><b>'+cn(c)+'</b><small>'+sub+'</small>'+(own?'':'<i><u style="width:'+pct+'%"></u></i>')+'</div>'+btn+haul+'</div>'});
  return h+'</div>'}
var TG=window.Telegram&&window.Telegram.WebApp,TOP=null;
function api(list){if(!TG||!TG.initData)return Promise.reject();return fetch("https://tight-salad-f8a8rysak-top.dimau4804.workers.dev/score",{method:"POST",body:JSON.stringify({init:TG.initData,orders:Math.floor(S.orders),total:Math.floor(S.total),list:list?1:0,wk:S.more&&S.more.wk!=null?Math.floor(S.orders-S.more.base):0,wn:S.more?S.more.wk:null})}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function loadTop(){TOP=null;api(1).then(function(d){TOP=d},function(){TOP=false}).then(function(){if(screen==="top")renderScreen();else if(!screen&&S.tab==="city"&&S.cseg==="top")renderTab()})}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return"&#"+c.charCodeAt(0)+";"})}
function topHTML(){return head(X("top"))+topBody()+"</div>"}
function topBody(){var h=rivHTML()+'<div class="card cur"><div class="top"><h3>'+X("you")+'</h3><span class="pill">'+X("orders",[fmt(S.orders)])+' · '+fmt(S.total)+' $</span></div></div>';
  if(TOP){h+='<div class="qh">'+X("online")+'</div><div class="list">';TOP.top.forEach(function(r,i){h+='<div class="card"><div class="top"><h3>'+(i+1)+". "+esc(r.name)+'</h3><span class="pill">'+X("orders",[fmt(r.orders)])+' · '+(r.total!=null?fmt(+r.total||0)+' $':'—')+'</span></div></div>'});h+='</div><p>'+X("place",[esc(TOP.rank)])+'</p>'}
  else h+='<p>'+X(TOP===false?"top_off":"loading")+'</p>';
  return h}
var topAt=0;
function socialHTML(){var r=S.cseg==="top";
  var sb=function(id,n,on){return '<button type="button" class="b '+(on?"main":"plain")+'" aria-pressed="'+on+'" data-act="cseg:'+id+'">'+n+'</button>'};
  if(r&&Date.now()-topAt>30000){topAt=Date.now();setTimeout(loadTop,0)}
  return '<div class="btns" style="margin-top:12px">'+sb("clan","🛡 "+L3("Клан","Клан","Clan"),!r)+sb("top","🏆 "+L3("Рейтинг","Рейтинг","Ranking"),r)+'</div>'+
    (r?'<div class="list" style="margin-top:12px">'+topBody()+'</div>':'<div class="card" id="clanBox" style="margin-top:12px"></div>')}
setInterval(function(){api().catch(function(){})},30000);
function raining(){return season().id==="autumn"}
function outfit(){return Math.pow(0.7,S.orders<50?0:missing().length)*Math.pow(0.9,CLOTH.filter(function(c){return c.season===season().id&&S.clothes[c.id]&&wearOf(c.id)>50}).length)}
function wearOf(id){return (S.wear&&S.wear[id])||0}
function badWx(){return season().id==="winter"||raining()||Date.now()<(window.__wxEnd||0)}
function hurt(id,d){S.wear=S.wear||{};S.wear[id]=wearOf(id)+d;if(S.wear[id]<100)return false;delete S.clothes[id];S.wear[id]=0;return true}
function fixCost(c){return Math.max(10,Math.round(clothCost(c)*wearOf(c.id)/100*0.6/10)*10)}
function penSet(d,m){if(!(S.pen&&S.pen.d>0&&S.pen.m<=m))S.pen={d:d,m:m}}
function penClear(){if(S.pen&&S.pen.m>0.5)S.pen=null}
function penM(){return S.pen&&S.pen.d>0?S.pen.m:1}
function slow(id){return 1+(season().id==="winter"?window.__snow||0:0)*({rollers:.9,ebike:.7,cargo:.8,van:.15,drone:0,foot:.15,bike:.8,escooter:.6,moped:.4,car:.15}[id])}
var ORD3=[{m:1,e:1,r:0,who:"👵",n:["Близкий","Близьке","Near"],d:["×1","×1","×1"]},{m:1.6,e:1.7,r:0,who:"🧑‍💻",n:["Дальний","Далеке","Far"],d:["×1,6 · ⚡×1,7","×1,6 · ⚡×1,7","×1.6 · ⚡×1.7"]},{m:1.5,e:1.2,r:.25,who:"👨‍🍳",n:["Хрупкий","Крихке","Fragile"],d:["×1,5 · риск 25%","×1,5 · ризик 25%","×1.5 · 25% risk"]}];
function ordPick(){return S.orders<30?0:S.pick||0}
function trust(i,k){var a=S.trust||(S.trust=[0,0,0]),l=Math.floor(a[i]/200);a[i]+=k;if(l<5&&Math.floor(a[i]/200)>l){var r=r10(netNow()*10,10);S.money+=r;S.total+=r;say(ORD3[i].who+" "+L3("Доверие клиента растёт: +","Довіра клієнта росте: +","Client trust up: +")+fmt(r)+" $",false,3500)}}
function ordHTML(){if(S.orders<30)return "";return '<div class="ords">'+ORD3.map(function(o,i){return '<button type="button" data-ord="'+i+'" aria-pressed="'+(ordPick()===i)+'">'+o.who+" "+L3.apply(null,o.n)+'<small>'+L3.apply(null,o.d)+" · ★"+Math.min(5,Math.floor(((S.trust||[])[i]||0)/200))+'</small></button>'}).join("")+'</div>'}
function tripFor(v){
  var l=S.lv,cap=1+l.bag+v.bonus,sm=season().id==="summer"?1.2:1;
  var gross=v.base*(1+0.08*l.speed)*(1+0.06*l.shoes)*(1+0.06*vl(v.id))*outfit()*sm*penM()*boostM()*(1+gearSum("inc"))*(1+0.25*l.bag)*(raining()?1.15:1)*(1+0.1*lvl())*city().m*cityPay()*rateM()*(1+skinB("pay")),fuel=v.fuel*(1+l.bag)*(1-0.04*vl(v.id));
  
  if(v.id==="car"){gross*=1.15;fuel*=1.5}
  return {gross:gross,net:Math.max(gross-fuel,gross*0.2)*0.65*(v.id==="escooter"&&S.bat<=0?.5:1),fuel:fuel,cap:cap};
}
function trip(){return tripFor(vehicle())}
function energyCost(v){return (1+gearSum("en"))*v.en*(season().id==="summer"?1.4:1)*(raining()?0.75:1)*0.5*(1-0.03*vl(v.id))*cityEn()}
function maxEnergy(){return 30+8*S.lv.stam}
function tipChance(){return (5+3*S.lv.luck)/100+gearSum("tip")+skinB("tip")+(S.cur==="foot"?.04:S.cur==="moped"?.02:0)+(cid()==="odesa"?0.08:cid()==="rom"?0.1:cid()==="waw"?0.05:0)}
function autoInterval(){return slow(S.cur)*(S.cur==="escooter"?(S.bat<=0?2:.75):1)*1.6/(vehicle().spd*(1+0.25*S.lv.disp)*(1+0.08*S.lv.speed)*(1+gearSum("spd"))*(S.exh?0.33:1))}
function autoUnlocked(){return S.total>=AUTO_UNLOCK||S.auto}
function reqOk(rk,rn){return rk==="lvl"?lvl()+1>=rn:rk==="total"?S.total>=rn:rk==="day"?S.day>=rn:rk==="orders"?S.orders>=rn:rk==="quests"?S.qDone>=rn:S.lv[rk]>=rn}
var GEAR=[
 {id:"grips",sn:"winter",cost:4500,k:"inc",v:.12,veh:1},{id:"muffs",sn:"winter",cost:2400,k:"en",v:-.12,veh:1},{id:"thermo",sn:"winter",cost:1800,k:"tip",v:.04},
 {id:"fender",sn:"spring",cost:1500,k:"inc",v:.06,veh:1},{id:"mount",sn:"spring",cost:1200,k:"spd",v:.1},{id:"vest",sn:"spring",cost:1350,k:"en",v:-.08},
 {id:"cool",sn:"summer",cost:2700,k:"en",v:-.25},{id:"glasses",sn:"summer",cost:1050,k:"tip",v:.04},{id:"cooler",sn:"summer",cost:2100,k:"inc",v:.1},
 {id:"cover",sn:"autumn",cost:2100,k:"inc",v:.12},{id:"phone",sn:"autumn",cost:1200,k:"spd",v:.1},{id:"lamp",sn:"autumn",cost:1650,k:"en",v:-.1}];
function gearOn(g){return !!S.gear[g.id]&&g.sn===season().id&&(!g.veh||S.cur!=="foot")}
function gearSum(k){var x=0;GEAR.forEach(function(g){if(g.k===k&&gearOn(g))x+=g.v});return x}
function gearHTML(){
  var cs=season().id,h='<h2 style="margin-top:14px">'+t("g.t")+'</h2><p class="where" style="margin:0 0 10px">'+t("g.note")+'</p><div class="list">';
  GEAR.slice().sort(function(a,b){return (b.sn===cs)-(a.sn===cs)}).forEach(function(g){
    var own=!!S.gear[g.id],now=g.sn===cs;
    h+='<div class="card'+(now&&!own?" cur":"")+(!now&&!own?" qlock":"")+'"><div class="top"><h3>'+t("g."+g.id+".n")+'</h3>'+(own?'<span class="pill good">'+t("w.owned")+'</span>':now?'<span class="pill now">'+t("g.now")+'</span>':"")+'</div><p>'+t("g.season",[t("s."+g.sn+".n").toLowerCase()])+' · '+t("g.e."+g.k,[Math.round(Math.abs(g.v)*100)])+(g.veh?' · '+t("g.veh"):"")+'</p>'+
      (own?"":'<div class="btns">'+btn(t("b.buy"),fmt(g.cost)+" "+t("cur"),"gear:"+g.id,g.cost,"main")+'</div>')+'</div>';
  });
  return h+'</div>';
}
function reqMet(v){if(!v.req)return true;for(var k in v.req)if(!reqOk(k,v.req[k]))return false;return true}

/* ---------- Звук и музыка ---------- */
var AC=null,MG=null,mTimer=null,mStep=0,mNext=0;
function ensureAC(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return false}}
  if(AC.state==="suspended")AC.resume();
  return true;
}
function tone(f,d,t0,type,vol,dest){try{var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime+t0;o.type=type||"sine";o.frequency.setValueAtTime(f,n);
  g.gain.setValueAtTime(vol||0.07,n);g.gain.exponentialRampToValueAtTime(0.0001,n+d);o.connect(g);g.connect(dest||AC.destination);o.start(n);o.stop(n+d+0.03)}catch(e){}}
function snd(k){
  if(!S.sound||!ensureAC())return;
  if(k==="tap")tone(520,0.05,0,"square",0.035);
  if(k==="auto")tone(420,0.05,0,"triangle",0.02);
  if(k==="tip"){tone(880,0.12,0);tone(1320,0.2,0.1)}
  if(k==="buy"){tone(440,0.08,0);tone(660,0.14,0.08)}
  if(k==="bad")tone(180,0.25,0,"sawtooth",0.05);
  if(k==="ach"){tone(523,0.12,0);tone(659,0.12,0.1);tone(784,0.25,0.2)}
  if(k==="season"){tone(392,0.15,0);tone(494,0.15,0.12);tone(587,0.2,0.24)}
}
var PROG={
 spring:{bpm:96,ch:[[60,64,67,71],[65,69,72,76],[57,60,64,67],[55,59,62,67]]},
 summer:{bpm:110,ch:[[67,71,74,78],[62,66,69,73],[64,67,71,74],[60,64,67,71]]},
 autumn:{bpm:88,ch:[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,65]]},
 winter:{bpm:76,ch:[[62,65,69,72],[58,62,65,69],[65,69,72,76],[60,64,67,71]]}};
function mtof(m){return 440*Math.pow(2,(m-69)/12)}
function mnote(f,t0,d,type,vol,lp){
  try{var o=AC.createOscillator(),g=AC.createGain(),n=t0,out=g;o.type=type;o.frequency.setValueAtTime(f,n);
    g.gain.setValueAtTime(0.0001,n);g.gain.linearRampToValueAtTime(vol,n+Math.min(0.04,d/3));g.gain.exponentialRampToValueAtTime(0.0001,n+d);
    o.connect(g);if(lp){var fl=AC.createBiquadFilter();fl.type="lowpass";fl.frequency.value=lp;g.connect(fl);out=fl}
    out.connect(MG);o.start(n);o.stop(n+d+0.05)}catch(e){}
}
function sched(){
  if(!AC||!MG)return;
  if(mNext<AC.currentTime)mNext=AC.currentTime+0.05;
  var pr=PROG[season().id],spb=60/pr.bpm/2,ss=season().id;
  while(mNext<AC.currentTime+0.5){
    var bar=Math.floor(mStep/8)%4,st=mStep%8,ch=pr.ch[bar];
    if(st===0){
      ch.forEach(function(n){mnote(mtof(n-12),mNext,spb*8.5,"sine",0.045,1400)});
      mnote(mtof(ch[0]-24),mNext,spb*4,"triangle",0.16,400);
    }
    if(st===4)mnote(mtof(ch[0]-24+7),mNext,spb*3,"triangle",0.12,400);
    if(Math.random()<(ss==="winter"?0.45:0.78))mnote(mtof(ch[(st*3+bar)%ch.length]+12),mNext,spb*1.8,"triangle",0.055,2200);
    if((st===0||st===3||st===6)&&Math.random()<0.3){var pent=[0,2,4,7,9];mnote(mtof(ch[0]+24+pent[Math.floor(Math.random()*5)]),mNext,spb*3,"sine",0.05)}
    if(ss==="winter"&&st===0)mnote(mtof(ch[2]+24),mNext,spb*6,"sine",0.04);
    if(ss==="summer"&&(st===2||st===6))mnote(mtof(ch[0]-12),mNext,spb*0.6,"square",0.025,900);
    mNext+=spb;mStep++;
  }
}
function musicStart(){
  if(!S.music||!ensureAC())return;
  if(!MG){MG=AC.createGain();MG.gain.value=0;MG.connect(AC.destination)}
  MG.gain.cancelScheduledValues(AC.currentTime);MG.gain.setTargetAtTime(0.55,AC.currentTime,0.4);
  if(!mTimer){mNext=AC.currentTime+0.15;mStep=0;mTimer=setInterval(sched,120)}
}
function musicStop(){
  if(MG&&AC){MG.gain.cancelScheduledValues(AC.currentTime);MG.gain.setTargetAtTime(0,AC.currentTime,0.15)}
  clearInterval(mTimer);mTimer=null;
}
["pointerdown","keydown","touchstart"].forEach(function(ev){document.addEventListener(ev,function(){if(S.music)musicStart()},{passive:true})});
document.addEventListener("visibilitychange",function(){
  if(document.hidden){save();if(AC&&AC.state==="running")AC.suspend()}
  else if(AC&&(S.music||S.sound))AC.resume();
});

var toastT;
function say(msg,bad,ms){var e=$("toast");e.textContent=msg;e.className="toast on"+(bad?" bad":"");clearTimeout(toastT);toastT=setTimeout(function(){e.className="toast"},ms||2800)}

/* ---------- Задания и скины ---------- */
var HOLS=[{id:"newyear",a:[12,15],b:[1,10]},{id:"valentine",a:[2,10],b:[2,16]},{id:"women",a:[3,5],b:[3,9]},{id:"indep",a:[8,20],b:[8,28]},{id:"halloween",a:[10,25],b:[11,2]}];
var SKN={
 default:{j:null,a:null,acc:""},
 winter:{sn:"winter",j:"#2f5f9a",a:"#f2f2f2",acc:'<path d="M-6 -43a6 6 0 0 1 12 0z" fill="#d94b4b"/><rect x="-6.5" y="-44.4" width="13" height="2.6" rx="1" fill="#f2f2f2"/><circle cx="0" cy="-49.5" r="2" fill="#f2f2f2"/><rect x="-6" y="-36.5" width="12" height="3" fill="#f2f2f2"/>'},
 spring:{sn:"spring",j:"#4f9f62",a:"#f4a3c0",acc:'<circle cx="4" cy="-47" r="2" fill="#f4a3c0"/><circle cx="7" cy="-45" r="2" fill="#f08cb4"/><circle cx="5.5" cy="-45.8" r="1" fill="#ffd23f"/>'},
 summer:{sn:"summer",j:"#ef8a3a",a:"#ffd23f",acc:'<ellipse cx="0" cy="-45" rx="10" ry="2.2" fill="#e8c46a"/><path d="M-5.5 -45a5.5 5 0 0 1 11 0z" fill="#e8c46a"/><rect x="-5.5" y="-46.4" width="11" height="1.6" fill="#d94b4b"/>'},
 autumn:{sn:"autumn",j:"#a8582a",a:"#6b3a1a",acc:'<ellipse cx="0" cy="-46" rx="7" ry="2.8" fill="#c7622d"/><circle cx="0" cy="-49" r="1" fill="#6b3a1a"/>'},
 newyear:{hol:"newyear",j:"#c62f2f",a:"#ffffff",acc:'<path d="M-6.5 -43.5q6.5 -14 14 -5l-1 5z" fill="#e23b3b"/><rect x="-7" y="-44.5" width="14" height="3" rx="1.5" fill="#fff"/><circle cx="7.5" cy="-48.5" r="2" fill="#fff"/>'},
 valentine:{hol:"valentine",j:"#d6527a",a:"#ffd1dc",acc:'<path d="M0 -46c-3 -4 -7 0 0 5c7 -5 3 -9 0 -5z" fill="#ff5a7a"/>'},
 women:{hol:"women",j:"#9a5bc4",a:"#ffd23f",acc:'<circle cx="4" cy="-46" r="1.7" fill="#ffd23f"/><circle cx="6.6" cy="-47.5" r="1.7" fill="#ffd23f"/><circle cx="7" cy="-44.4" r="1.7" fill="#ffd23f"/>'},
 indep:{hol:"indep",j:"#2c6fd1",a:"#f5d02f",acc:'<path d="M-6 -44q6 -5 12 0" fill="none" stroke="#f5d02f" stroke-width="2"/><circle cx="-5" cy="-44" r="1.4" fill="#e5484d"/><circle cx="5" cy="-44" r="1.4" fill="#2c6fd1"/>'},
 halloween:{hol:"halloween",j:"#5b2e91",a:"#f08a24",acc:'<ellipse cx="0" cy="-43.5" rx="9" ry="2" fill="#2a1a3d"/><path d="M-5 -44l5 -14l5 14z" fill="#2a1a3d"/><rect x="-5" y="-47.5" width="10" height="2" fill="#f08a24"/>'}};
var SK_ORDER=["default","winter","spring","summer","autumn","newyear","valentine","women","indep","halloween"];
function rndN(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function r10(n,s){return Math.max(s,Math.round(n/s)*s)}
function dkey(d){d=d||new Date();return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate()}
function holWin(h,now){
  var y=now.getFullYear(),s=new Date(y,h.a[0]-1,h.a[1]),e=new Date(y,h.b[0]-1,h.b[1],23,59,59);
  if(e<s){if(now>=s)e=new Date(y+1,h.b[0]-1,h.b[1],23,59,59);else s=new Date(y-1,h.a[0]-1,h.a[1])}
  return {s:s,e:e,on:now>=s&&now<=e,key:h.id+s.getFullYear()};
}
function nextHol(now){
  var best=null;
  HOLS.forEach(function(h){var w=holWin(h,now);if(w.on)return;var st=new Date(w.s.getFullYear()+(now>w.e?1:0),h.a[0]-1,h.a[1]);if(!best||st<best.st)best={h:h,st:st}});
  return best;
}
function netNow(){return Math.max(2,trip().net/boostM())}
function mkQ(id,kind,ti,parts,money,skin,ex){return Object.assign({id:id,kind:kind,ti:ti,parts:parts,rw:{money:money,skin:skin||null},done:false,claimed:false},ex||{})}
function genDaily(dk){
  var n=netNow(),pool=[["orders",rndN(450,750)],["earned",r10(n*rndN(400,650),100)],["tips",rndN(12,22)],["boost",rndN(2,3)],["ev",rndN(6,9)],["locs",rndN(40,60)]];
  if(autoUnlocked())pool.push(["auto",rndN(250,450)]);
  if(lvSum()<80)pool.push(["up",rndN(5,8)]);
  var out=[mkQ("d0-"+dk,"daily","q.d.days",[{k:"days",tg:rndN(36,45),pr:0}],r10(n*320,10))];
  for(var i=1;i<=2;i++){var p=pool.splice(Math.floor(Math.random()*pool.length),1)[0];
    out.push(mkQ("d"+i+"-"+dk,"daily","q.d."+p[0],[{k:p[0],tg:p[1],pr:0}],r10(n*rndN(160,240),10)))}
  return out;
}
function genSeason(){
  var n=netNow();
  function sq(id,parts){return mkQ("s_"+id,"season","q.s."+id,parts,r10(n*1200,10),id,{sn:id})}
  return {winter:sq("winter",[{k:"orders",tg:400,pr:0},{k:"days",tg:10,pr:0}]),
    spring:sq("spring",[{k:"earned",tg:r10(n*500,100),pr:0},{k:"ev",tg:6,pr:0}]),
    summer:sq("summer",[{k:"tips",tg:15,pr:0},{k:"orders",tg:400,pr:0}]),
    autumn:sq("autumn",[{k:"rain",tg:300,pr:0},{k:"days",tg:10,pr:0}])};
}
function allQ(){var a=S.q.daily.slice();["winter","spring","summer","autumn"].forEach(function(k){a.push(S.q.ss[k])});if(S.q.hol)a.push(S.q.hol);return a}
function claimQ(q){
  if(!q.done||q.claimed)return;
  q.claimed=true;S.money+=q.rw.money;S.qDone++;
  var m=t("q.got",[fmt(q.rw.money)]);
  if(q.rw.skin){S.skins[q.rw.skin]=true;S.skin=q.rw.skin;m+=" "+t("sk.got",[t("sk."+q.rw.skin)])}
  say(m,false,4200);snd("ach");
}
function qInit(){
  var now=new Date(),dk=dkey(now),ch=false;
  if(!S.q||!S.q.ss)S.q={date:"",daily:[],ss:genSeason(),hol:null};
  function bad(q){return !q||!(q.rw&&q.rw.money>0)||q.parts.some(function(p){return !(p.tg>0)||!(p.pr>=0)})}
  if(S.q.daily.some(bad)){S.q.daily=genDaily(dk);S.q.date=dk;ch=true}
  ["winter","spring","summer","autumn"].forEach(function(k){if(bad(S.q.ss[k])){S.q.ss=genSeason();ch=true}});
  if(S.q.hol&&bad(S.q.hol)){delete S.qh[S.q.hol.id.slice(2)];S.q.hol=null;ch=true}
  if(S.q.date!==dk){
    S.q.daily.forEach(function(q){claimQ(q)});
    S.q.daily=genDaily(dk);S.q.date=dk;ch=true}
  if(S.q.hol&&now.getTime()>S.q.hol.e){claimQ(S.q.hol);S.q.hol=null;ch=true}
  if(!S.q.hol)HOLS.forEach(function(h){var w=holWin(h,now);
    if(w.on&&!S.qh[w.key]&&!S.q.hol){S.qh[w.key]=true;var n=netNow();
      S.q.hol=mkQ("h_"+w.key,"hol","q.h."+h.id,[{k:"orders",tg:rndN(450,600),pr:0},{k:"days",tg:rndN(36,45),pr:0},{k:"tips",tg:rndN(10,15),pr:0}],r10(n*1500,10),h.id,{e:w.e.getTime()});ch=true}});
  return ch;
}
function qAdd(k,n){
  if(!S.q)return;
  var sn=season().id,fin=false,ch=false;
  allQ().forEach(function(q){
    if(q.done||(q.sn&&q.sn!==sn))return;
    var hit=false;
    q.parts.forEach(function(p){if(p.k===k&&p.pr<p.tg){p.pr=Math.min(p.tg,p.pr+n);hit=true}});
    if(!hit)return;ch=true;
    if(q.parts.every(function(p){return p.pr>=p.tg})){q.done=true;fin=true;say(t("q.done",[t(q.ti)]),false,3600);snd("ach")}
  });
  if(fin&&S.tab==="q"&&!screen)renderTab();
}
function rwText(q){return fmt(q.rw.money)+" "+t("cur")+(q.rw.skin?" + "+t("sk."+q.rw.skin):"")}
var qSeg="d";
var QICO={days:"📅",orders:"📦",earned:"💰",tips:"🪙",auto:"🤖",boost:"⚡",ev:"🚦",up:"⬆️",locs:"🗺️",rain:"🌧️"};
var SICO={winter:"❄️",spring:"🌸",summer:"☀️",autumn:"🍂"};
function qCard(q){
  var lock=q.sn&&q.sn!==season().id&&!q.done&&!q.claimed;
  var ico=q.kind==="hol"?"🎉":q.sn?SICO[q.sn]:QICO[q.parts[0].k]||"📦";
  var sub=lock?"🔒 "+t("q.wait",[t("s."+q.sn+".n")]):q.rw.skin?"🎁 "+t("sk."+q.rw.skin):"";
  var h='<div class="qc q-'+(q.kind==="hol"?"hol":q.sn||"day")+(q.done&&!q.claimed?" ready":"")+(q.claimed?" got":"")+(lock?" lock":"")+'">'+
    '<div class="qt"><i class="qi">'+ico+'</i><div class="qn"><b>'+t(q.ti)+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</div><span class="qr">'+(q.claimed?"✓":"+"+fmt(q.rw.money)+" $")+'</span></div>';
  if(!lock&&!q.claimed){h+='<div class="qp">';
    q.parts.forEach(function(p,i){h+='<div><div class="ln"><span>'+t("pl."+p.k,[fmt(p.tg)])+'</span><b id="qv-'+q.id+'-'+i+'"></b></div><div class="bar"><i id="qb-'+q.id+'-'+i+'"></i></div></div>'});
    h+='</div>';}
  if(q.done&&!q.claimed)h+='<div class="btns">'+btn(t("q.claim"),"","qclaim:"+q.id,null,"main")+'</div>';
  return h+'</div>';
}
function tabQuests(){
  var now=new Date(),cs=season().id,order=["winter","spring","summer","autumn"].sort(function(a,b){return (b===cs)-(a===cs)});
  var ready=function(l){return l.filter(function(q){return q&&q.done&&!q.claimed}).length};
  var seg=function(id,ico,name,n){return '<button type="button" data-qs="'+id+'" aria-pressed="'+(qSeg===id)+'"><i>'+ico+'</i>'+name+(n?'<em>'+n+'</em>':'')+'</button>'};
  var n=lvl();
  var h='<h2>'+t("q.title")+'</h2>'+
    '<div class="qlvl"><i>'+(n+1)+'</i><div><div id="lvlText">'+lvlText()+'</div><div class="bar"><i id="lvlBar" style="width:'+lvlPct()+'%"></i></div><div class="where" id="chLine">'+chText()+'</div></div></div>'+
    '<div class="qseg">'+seg("d","📅",t("q.daily"),ready(S.q.daily))+seg("t","⏱",L3("На время","На час","Timed"),0)+
      seg("s",SICO[cs],t("q.season"),ready(order.map(function(k){return S.q.ss[k]})))+seg("h","🎉",t("q.hol"),ready([S.q.hol]))+'</div>'+
    '<div class="qlist">';
  if(qSeg==="d"){
    h+='<p class="qnote" id="qReset"></p>';
    S.q.daily.forEach(function(q){h+=qCard(q)});
  }else if(qSeg==="t"){
    h+='<p class="qnote">'+X("ch_title")+'</p><div class="chgrid">';
    CHL.forEach(function(c,i){var on=S.ch&&S.ch.tg===c[0],rw=on?S.ch.rw:r10(netNow()*c[0]*0.5,10);
      h+='<div class="chc'+(on?" on":"")+'"><b>'+fmt(c[0])+' 👆</b><span>⏱ '+c[1]+' '+L3("мин","хв","min")+'</span><strong>+'+fmt(rw)+' $</strong>'+(on?'<div class="where" id="chNow">'+chText()+'</div>':'<button class="b main" data-act="ch:'+i+'"'+(S.ch||chWait()?' disabled':'')+'>'+(chWait()?chWaitText():X("ch_start"))+'</button>')+'</div>'});
    h+='</div>';
  }else if(qSeg==="s"){
    h+='<p class="qnote">'+t("q.seasonN")+'</p>';
    order.forEach(function(k){h+=qCard(S.q.ss[k])});
  }else{
    if(S.q.hol)h+='<p class="qnote">⏳ '+t("q.until",[new Date(S.q.hol.e).toLocaleDateString(LOC[S.lang],{day:"numeric",month:"long"})])+'</p>'+qCard(S.q.hol);
    else{var nh=nextHol(now);h+='<p class="qnote">'+(nh?t("q.noHol",[t("q.h."+nh.h.id),t("h."+nh.h.id+".dt")]):"")+'</p>'}
    h+='<div class="qc"><b>🗓️ '+t("q.cal")+'</b><div class="qcal">';
    HOLS.forEach(function(x){var on=holWin(x,now).on;h+='<div'+(on?' class="on"':'')+'><span>'+t("q.h."+x.id)+'</span><small>'+t("h."+x.id+".dt")+'</small></div>'});
    h+='</div></div>';
  }
  return h+'</div>';
}
document.addEventListener("click",function(ev){
  var b=ev.target.closest("[data-qs]");if(!b)return;qSeg=b.getAttribute("data-qs");renderTab();
});
function fmtT(ms){var s=Math.max(0,Math.floor(ms/1000)),hh=Math.floor(s/3600),mm=Math.floor(s%3600/60),ss=s%60;return hh+":"+(mm<10?"0":"")+mm+":"+(ss<10?"0":"")+ss}
function updateQuestUI(){
  if(!S.q)return;
  var r=$("qReset");
  if(r){var nx=new Date();nx.setHours(24,0,0,0);r.textContent=t("q.reset",[fmtT(nx-Date.now())])}
  allQ().forEach(function(q){q.parts.forEach(function(p,i){
    var v=$("qv-"+q.id+"-"+i),b=$("qb-"+q.id+"-"+i);
    if(v)v.textContent=fmt(p.pr)+" / "+fmt(p.tg);if(b)b.style.width=(p.pr/p.tg*100)+"%"})});
}
function qClaimable(){return !!S.q&&allQ().some(function(q){return q.done&&!q.claimed})}
/* редкость, бонусы, цены и значки: [редкость 0-3, вид бонуса, величина, цена, значки] */
var SKX={winter:[1,"en",.05],spring:[1,"tip",.02],summer:[1,"tip",.03],autumn:[1,"pay",.03],newyear:[2,"pay",.05],valentine:[2,"tip",.04],women:[2,"tip",.04],indep:[2,"en",.07],halloween:[2,"pay",.05],
  neon:[1,"en",.05,500000],cosmo:[2,"pay",.08,3000000],gold:[3,"pay",.15,50000000],post:[1,"tip",.03,0,5],pilot:[2,"en",.1,0,10],world:[3,"pay",.12,0,20]};
(function(){function crown(c){return '<path d="M-6 -45v-7l3.5 3.5 2.5-5 2.5 5 3.5-3.5v7z" fill="'+c+'"/>'}
  function cap(c,d){return '<path d="M-6 -43a6 6 0 0 1 12 0z" fill="'+c+'"/><rect x="0" y="-44.5" width="10" height="2" rx="1" fill="'+d+'"/>'}
  var N={neon:["#7b2ff7","#2ef2c0",cap("#2ef2c0","#7b2ff7"),"Неон","Неон","Neon"],
    cosmo:["#dfe6f0","#3d7bff",'<circle cx="0" cy="-42" r="10" fill="#9fd4ff" opacity=".35" stroke="#fff" stroke-width="1.5"/>',"Космонавт","Космонавт","Astronaut"],
    gold:["#e8b100","#fff1a8",'<circle cx="0" cy="-32" r="22" fill="#ffd23f" opacity=".22"/>'+crown("#ffd23f"),"Золотой король","Золотий король","Golden King"],
    post:["#2457a8","#f2c230",cap("#2457a8","#14233f"),"Почтальон","Листоноша","Postman"],
    pilot:["#6b4a2b","#f4ead5",cap("#6b4a2b","#222")+'<rect x="-5" y="-45" width="10" height="2.5" rx="1" fill="#9fd4ff"/>',"Пилот","Пілот","Pilot"],
    world:["#0f8f7a","#ffd23f",crown("#8fe3ff"),"Гражданин мира","Громадянин світу","World Citizen"]};
  Object.keys(N).forEach(function(k){var v=N[k];SKN[k]={j:v[0],a:v[1],acc:v[2]};SK_ORDER.push(k);["ru","uk","en"].forEach(function(l,i){D[l]["sk."+k]=v[3+i]})})})();
function skinB(kind){var x=SKX[S.skin];return x&&x[1]===kind?x[2]:0}
[["winter",300000],["summer",300000],["autumn",300000],["newyear",1500000],["halloween",1500000],["post",800000],["pilot",4000000]].forEach(function(a){SKX[a[0]][3]=a[1]});
SK_ORDER=SK_ORDER.filter(function(id){return["spring","valentine","women","indep"].indexOf(id)<0});
function badges(){return Object.keys(S.cgDone||{}).length}
function countries(){var cc={kyiv:"ua",odesa:"ua",ny:"us",was:"us",spb:"ru",msk:"ru"},o={};CITIES.forEach(function(c){if(!c.price||(S.cities&&S.cities[c.id]))o[cc[c.id]||c.id]=1});return Object.keys(o).length}
var GOAL={
  world:[countries,10,"🌍",["Открой 10 стран","Відкрий 10 країн","Unlock 10 countries"]],
  legend:[function(){return S.orders||0},10000,"📦",["Выполни 10 000 доставок","Виконай 10 000 доставок","Make 10,000 deliveries"]],
  tycoon:[function(){return S.total||0},100000000,"💰",["Заработай 100 000 000 $","Зароби 100 000 000 $","Earn 100,000,000 $"]],
  collector:[function(){return Object.keys(S.veh).filter(function(k){return k!=="foot"&&S.veh[k]==="own"}).length},9,"🚚",["Купи весь транспорт","Купи весь транспорт","Own every vehicle"]]};
[["legend","#c0392b","#ffd23f","world",[2,"tip",.05],["Легенда доставки","Легенда доставки","Delivery legend"]],
 ["tycoon","#1f2430","#ffc244","gold",[3,"pay",.1],["Магнат","Магнат","Tycoon"]],
 ["collector","#2f6fd0","#e8ebef","pilot",[2,"en",.1],["Коллекционер","Колекціонер","Collector"]]].forEach(function(a){
  SKN[a[0]]={j:a[1],a:a[2],acc:(SKN[a[3]]||{}).acc};SKX[a[0]]=a[4];SK_ORDER.push(a[0]);["ru","uk","en"].forEach(function(l,i){D[l]["sk."+a[0]]=a[5][i]})});
function goalSkins(){Object.keys(GOAL).forEach(function(id){if(!S.skins[id]&&GOAL[id][0]()>=GOAL[id][1]){S.skins[id]=true;say(GOAL[id][2]+" "+t("sk.got",[t("sk."+id)]),false,4200)}})}
function goalHow(id){var g=GOAL[id];return g[2]+" "+L3(g[3][0],g[3][1],g[3][2])+": "+fmt(Math.min(g[1],Math.floor(g[0]())))+" / "+fmt(g[1])}
setInterval(function(){
  var x=$("xline");if(!x||S.tab!=="orders")return;
  var e=$("skinGoal");if(!e){e=document.createElement("div");e.id="skinGoal";x.parentNode.insertBefore(e,x.nextSibling)}
  var best=null,k=-1;Object.keys(GOAL).forEach(function(id){var r=GOAL[id][0]()/GOAL[id][1];if(!S.skins[id]&&r<1&&r>k){k=r;best=id}});
  var other=$("nextGoal");var msg=best&&!(other&&other.offsetParent!==null&&other.textContent)?L3("Следующий скин. ","Наступний скін. ","Next skin. ")+goalHow(best):"";
  if(e.textContent!==msg)e.textContent=msg},1000);
function skinsHTML(){
  goalSkins();
  SK_ORDER.forEach(function(id){var x=SKX[id];if(x&&x[4]&&badges()>=x[4])S.skins[id]=true});
  var R=[L3("Обычный","Звичайний","Common"),L3("Редкий","Рідкісний","Rare"),L3("Эпический","Епічний","Epic"),L3("Легендарный","Легендарний","Legendary")],C=["#8a8a85","#2f7de1","#9b4dff","#f0a500"],
    B={en:L3("отдых быстрее","відпочинок швидше","faster rest"),tip:L3("чаевые чаще","чайові частіше","more tips"),pay:L3("оплата","оплата","pay")};
  if(SK_ORDER.indexOf(S.skin)<0)S.skin="default";
  var h='<h2 style="margin-top:14px">'+t("sk.t")+'</h2><div class="list">';
  SK_ORDER.forEach(function(id){
    var sk=SKN[id],x=SKX[id]||[0],own=!!S.skins[id],on=S.skin===id,r=x[0];
    var free=x[4]?"🏅 "+Math.min(badges(),x[4])+" / "+x[4]:sk.hol?t("sk.how.hol",[t("q.h."+sk.hol)]):sk.sn?t("sk.how.season",[t("q.s."+sk.sn)]):"";
    var how=id==="default"?t("sk.none"):own?"":GOAL[id]?goalHow(id):fmt(x[3])+" $"+(free?" "+L3("или","або","or")+": "+free:"");
    var act=own&&!on?btn(t("sk.wear"),"","skin:"+id,null,"plain"):!own&&x[3]?btn(L3("Купить","Купити","Buy"),fmt(x[3])+" $","buysk:"+id,x[3],"plain"):"";
    h+='<div class="card'+(on?" cur":"")+'" style="border:2px solid '+C[r]+(r===3?";box-shadow:0 0 14px "+C[r]:"")+'"><div class="skrow"><svg viewBox="-24 -58 48 60" aria-hidden="true">'+legs(0,-19)+person(0,0,false,id)+'</svg><div class="tx"><div class="top"><h3>'+t("sk."+id)+'</h3>'+(on?'<span class="pill good">'+t("sk.worn")+'</span>':own?'<span class="pill">'+t("sk.have")+'</span>':"")+'</div><p><b style="color:'+C[r]+'">'+R[r]+'</b>'+(x[1]?" · +"+Math.round(x[2]*100)+"% "+B[x[1]]:"")+'</p><p>'+how+'</p>'+(act?'<div class="btns">'+act+'</div>':"")+'</div></div></div>';
  });
  return h+'</div>';
}

/* ---------- Игровая логика ---------- */
var restTap=0;
function doTrip(mult,x,y,isAuto){
  if(!isAuto){if(Date.now()-restTap<100)return false;restTap=Date.now()}
  var tr=trip(),v=vehicle(),c=energyCost(v)*ORD3[ordPick()].e,f=1;
  if(!S.exh&&S.energy<c)S.exh=true;
  if(S.exh){if(!isAuto)return false;f=0.5}
  else{S.energy=Math.max(0,S.energy-c);if(S.energy<c){S.exh=true;setMood("tired",2200,"b.tired")}}
  var o=ORD3[ordPick()],broke=Math.random()<o.r;
  if(!isAuto){S.streak=Date.now()-(S.lastT||0)<3000?Math.min(40,(S.streak||0)+1):0;S.lastT=Date.now()}
  var tip=!broke&&Math.random()<tipChance(),g=broke?0:tr.net*f*mult*o.m*(1+(isAuto?0:(S.streak||0)*.0025))*(tip?(cid()==="ny"?5:3):1);
  if(broke&&!isAuto)say("💔 "+L3("Хрупкий заказ разбит","Крихке замовлення розбите","Fragile order broke"),true);
  trust(ordPick(),tr.cap);
  var was=lvl();shift();
  S.money+=g;S.total+=g;S.orders+=tr.cap;if(!isAuto){S.taps=(S.taps||0)+1;lastTap=Date.now();var hm=$("home");if(hm)hm.remove()}
  shiftTrip(g,tr.cap);cityOrders(tr.cap);jobTrip();jobDraw();if(!isAuto){setTimeout(tryBreak,400);setTimeout(tryDoor,500)}
  if(lvl()>was){say(X("lvup",[lvl()]),false,4000);snd("ach")}
  qAdd("orders",tr.cap);qAdd("earned",g);if(tip)qAdd("tips",1);if(isAuto)qAdd("auto",1);if(season().id==="autumn"&&!missing().length)qAdd("rain",tr.cap);
  deliver();setMood("happy",tip?2600:700,tip?"b.tip":null);
  var dl=0;if(!tip&&Math.random()<0.3&&canTalk()){showBubble(t("cu."+Math.floor(Math.random()*3)),2000);dl=1100}
  if(tip||dl||Math.random()<0.4)setTimeout(function(){clientSay(tip)},tip?900:dl);
  if(!isAuto||tip)floatText("+"+fmtD(g),x,y,tip);
  if(tip){addRate(0.01);S.f.tip=true;snd("tip")}else snd(isAuto?"auto":"tap");
  return true;
}
function floatText(txt,x,y,tip){
  var z=$("tapzone");if(!z)return;
  var r=z.getBoundingClientRect(),el=document.createElement("span");
  el.className="float"+(tip?" tip":"");el.textContent=txt;
  el.style.left=Math.max(8,Math.min(r.width-110,(x==null?r.width/2:x-r.left)-30))+"px";el.style.top=(y==null?30:y-r.top-20)+"px";
  z.appendChild(el);setTimeout(function(){el.remove()},850);
}
var parcelAt=0;
function deliver(){
  if(S.cur==="escooter"){if(S.bat==null)S.bat=100;if(S.bat>0&&!--S.bat)say("🔋 "+L3("Самокат разряжен: зарядка 30 с","Самокат розряджений: зарядка 30 с","Scooter empty: charging 30 s"),true)}
  var sc=$("scene");if(!sc)return;
  var p=$("parcel"),c=$("client"),W=sc.clientWidth,sx=W*0.05+118;
  p.style.left=sx+"px";p.style.setProperty("--dx",(W*0.77+14-sx)+"px");
  /* каждая коробка летит сама: новый тап не сбрасывает предыдущую */
  if(sc.querySelectorAll(".parcel.xp").length<5&&Date.now()-parcelAt>=130){
    parcelAt=Date.now();var q=p.cloneNode(false);q.removeAttribute("id");q.className="parcel xp fly";p.parentNode.appendChild(q);setTimeout(function(){q.remove()},750);
  }
  p.classList.remove("fly");c.classList.add("got");
  if(!clientT)clientT=setTimeout(swapClient,950);
}
/* ---------- Поломки, квартира, итог смены ---------- */
var FLATS=[[0,"Общежитие","Гуртожиток","Dorm"],[2000,"Своя студия","Своя студія","Studio"],[8000,"Квартира","Квартира","Flat"],[25000,"Пентхаус","Пентхаус","Penthouse"]];
var WALLS=["#ffe9d2","#dcefdc","#dbe6ff","#f3e1ff"];
function flatLv(){return Math.max(0,Math.min(3,Math.floor(Number(S.flat)||0)))}
function flatName(i){return L3(FLATS[i][1],FLATS[i][2],FLATS[i][3])}
var brkAt=Date.now();
function paused(){return !!($("xPlay")||$("brk")||$("shiftSum")||$("door")||$("lmk"))}
function card(id,html){var w=document.createElement("div");w.id=id;w.className="modal";w.innerHTML='<div class="evcard" role="dialog" aria-modal="true">'+html+'</div>';document.body.appendChild(w);return w}
/* ---------- Мини-игра «Домофон» ---------- */
function tryDoor(){
  if(!calmEv()||(S.taps||0)<(S.doorAt||200)||Date.now()-(S.doorT||0)<600000||S.quiet||modal||screen||paused()||$("tut")||$("xPop"))return;
  lastEv=Date.now();S.doorAt=(S.taps||0)+500;S.doorT=Date.now();save();
  var code="",typed="",ready=false,rw=r10(netNow()*15,10);
  for(var i=0;i<4;i++)code+=Math.floor(Math.random()*10);
  var keys="";
  [1,2,3,4,5,6,7,8,9,0].forEach(function(n){keys+='<button type="button" data-k="'+n+'" disabled style="min-height:48px;font:700 20px inherit;border:2px solid #456;border-radius:10px;background:#fff;color:#123'+(n?'':';grid-column:2')+'">'+n+'</button>'});
  var w=card("door",'<h3>🔔 '+L3("Домофон","Домофон","Intercom")+'</h3><p id="dMsg">'+L3("Клиент говорит код. Запомни!","Клієнт каже код. Запам’ятай!","Remember the code!")+'</p><div id="dCode" aria-live="polite" style="font-size:36px;font-weight:800;letter-spacing:8px;text-align:center;margin:8px 0">'+code+'</div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">'+keys+'</div>');
  setTimeout(function(){
    if(!w.isConnected)return;ready=true;
    w.querySelector("#dCode").textContent="••••";
    w.querySelector("#dMsg").textContent=L3("Набери код","Набери код","Enter the code");
    w.querySelectorAll("[data-k]").forEach(function(b){b.disabled=false});
  },2500);
  w.addEventListener("click",function(e){
    var b=e.target.closest("[data-k]");if(!b||!ready)return;
    typed+=b.getAttribute("data-k");snd("tap");
    w.querySelector("#dCode").textContent=typed+"••••".slice(typed.length);
    if(typed.length<4)return;
    ready=false;var ok=typed===code;
    if(ok){S.money+=rw;S.total+=rw;addRate(.03);snd("tip");save()}
    w.querySelector("#dMsg").textContent=ok?L3("Дверь открыта! +","Двері відчинено! +","Door open! +")+fmt(rw):L3("Не тот код. Клиент спустился сам, без бонуса. Код: ","Не той код. Бонусу немає. Код: ","Wrong code, no bonus. It was ")+code;
    setTimeout(function(){w.remove()},1800);
  });
}
function tryBreak(){
  var id=vehicle().id,lv=id==="foot"?0:vl(id);
  if(!calmEv()||S.orders<150||S.quiet||modal||screen||paused()||$("tut")||$("xPop")||Date.now()-brkAt<120000||Math.random()>0.03*(1-0.05*lv))return;
  brkAt=Date.now();lastEv=brkAt;
  S.hist=S.hist||{};(S.hist[id]||(S.hist[id]={n:0,e:0,b:0})).b++;
  var list={foot:[L3("Порвался шнурок","Порвався шнурок","A lace snapped"),L3("Отклеилась подошва","Відклеїлась підошва","A sole came off")],
   bike:[L3("Слетела цепь","Злетів ланцюг","The chain came off"),L3("Заклинил тормоз","Заклинило гальмо","The brake jammed"),L3("Восьмёрка на колесе","Вісімка на колесі","Buckled wheel")],
   escooter:[L3("Самокат заглох","Самокат заглух","The scooter died"),L3("Отошёл контакт","Відійшов контакт","Loose wire"),L3("Разболтался руль","Розхитався руль","Wobbly handlebar")],
   moped:[L3("Мопед заглох","Мопед заглух","The moped stalled"),L3("Залило свечу","Залило свічку","Flooded spark plug"),L3("Лопнул тросик газа","Лопнув тросик газу","Throttle cable snapped")],
    rollers:[L3("Отлетело колесо","Відлетіло колесо","A wheel came off"),L3("Порвалась застёжка","Порвалась застібка","A buckle snapped")],
    ebike:[L3("Слетела цепь","Злетів ланцюг","The chain came off"),L3("Отключился мотор","Вимкнувся мотор","The motor cut out")],
    cargo:[L3("Треснула платформа","Тріснула платформа","The deck cracked"),L3("Заклинил тормоз","Заклинило гальмо","The brake jammed")],
    van:[L3("Пробито колесо","Пробите колесо","Flat tyre"),L3("Не включается передача","Не вмикається передача","Stuck gear")],
    drone:[L3("Погнулась лопасть","Погнулась лопать","Bent propeller"),L3("Потерян сигнал","Втрачено сигнал","Signal lost")],
   car:[L3("Пробито колесо","Пробите колесо","Flat tyre"),L3("Закипел мотор","Закипів мотор","The engine overheated"),L3("Сел аккумулятор","Сів акумулятор","Dead battery")]}[id];
  var cost=r10(netNow()*10,10),pay=r10(netNow()*5,10),need=8-Math.floor(lv/3),left=need,sec=6,t0=0,iv=0;
  var w=card("brk",'<h3>🔧 '+rnd(list)+'</h3><p>'+L3("Что делаем?","Що робимо?","What now?")+'</p><div class="evamt" id="brkN"></div>'+
   '<button class="tap" data-b="self" style="min-height:64px">'+L3("Сам: "+need+" нажатий, +"+fmt(pay)+" $","Сам: "+need+" натискань, +"+fmt(pay)+" $","Myself: "+need+" taps, +"+fmt(pay)+" $")+'</button>'+
   '<button class="b plain" data-b="tape">'+L3("Изолента: бесплатно, шанс 50%","Ізострічка: безкоштовно, шанс 50%","Duct tape: free, 50% chance")+'</button>'+
   '<button class="b plain" data-b="pro">'+L3("Мастер: −","Майстер: −","Mechanic: −")+fmt(cost)+' $</button>');
  function fine(bonus){S.money+=bonus;S.total+=bonus;say(L3("Починено!","Полагоджено!","Fixed!")+(bonus?" +"+fmt(bonus)+" $":""));snd("ach")}
  function fee(k){var c=Math.min(S.money,r10(cost*k,10));S.money-=c;say(L3("Ремонт: −","Ремонт: −","Repair: −")+fmt(c)+" $",k>1);snd(k>1?"bad":"buy")}
  function end(){clearInterval(iv);w.remove();save();update()}
  function info(){$("brkN").textContent=left+" · "+Math.max(0,Math.ceil(sec-(Date.now()-t0)/1000))+" s"}
  w.querySelectorAll("button").forEach(function(b){b.onclick=function(){
    var k=b.getAttribute("data-b");
    if(k==="pro"){fee(1);return end()}
    if(k==="tape"){if(Math.random()<.5)fine(0);else fee(1.5);return end()}
    if(!t0){t0=Date.now();w.querySelectorAll('[data-b]:not([data-b="self"])').forEach(function(x){x.remove()});
      iv=setInterval(function(){if(Date.now()-t0>sec*1000){fee(1.5);end()}else info()},100)}
    if(--left<=0){fine(pay);end()}else info();
  }});
}
function shift(){if(!S.sh)S.sh={n:0,g:0,best:0,m0:S.money};return S.sh}
function shiftTrip(g,n){var h=shift();h.n+=n;h.g+=g;h.best=Math.max(h.best,g)}
var sumWait=null;
function shiftEnd(day,rent){var h=shift();if(h.n)sumWait={day:day,n:h.n,g:h.g,best:h.best,d:S.money-h.m0,rent:rent};S.sh={n:0,g:0,best:0,m0:S.money}}
setInterval(function(){
  if(!sumWait||modal||screen||paused()||$("tut")||$("xPop"))return;
  var h=sumWait;sumWait=null;
  function row(a,b){return '<div style="display:flex;justify-content:space-between;gap:12px"><span>'+a+'</span><b>'+b+'</b></div>'}
  var w=card("shiftSum",'<h3>'+L3("Итог смены, день ","Підсумок зміни, день ","Shift summary, day ")+h.day+'</h3>'+
    row(L3("Доставлено","Доставлено","Delivered"),fmt(h.n))+row(L3("Заработано на заказах","Зароблено на замовленнях","Earned on orders"),fmtD(h.g)+" $")+
    row(L3("Лучший рейс","Найкращий рейс","Best trip"),fmtD(h.best)+" $")+(h.rent?row(L3("Аренда","Оренда","Rent"),"−"+fmt(h.rent)+" $"):"")+
    row(L3("Деньги за смену","Гроші за зміну","Money this shift"),(h.d<0?"−":"+")+fmt(Math.abs(h.d))+" $")+
    '<button class="tap" style="min-height:56px">'+L3("Новая смена","Нова зміна","Next shift")+'</button>');
  w.querySelector("button").onclick=function(){w.remove()};
},500);
function endDay(){
  var paid=0;
  VEH.forEach(function(v){
    if(S.veh[v.id]==="rent"){
      var rr=vp(v).rent;if(S.money>=rr){S.money-=rr;paid+=rr}
      else{S.veh[v.id]=null;S.dep[v.id]=0;if(S.cur===v.id)S.cur="foot";say(t("rentLost",[t("v."+v.id+".n")]),true,4000);snd("bad")}
    }
  });
  shiftEnd(S.day,paid);
  if(S.pen){S.pen.d--;if(S.pen.d<=0)S.pen=null}
  if(S.fresh>0)S.fresh--;
  qAdd("days",1);
  if(S.strikes>0&&S.day%6===0)S.strikes--;
  S.day++;
  syncSeason();
  renderTab();checkAch();save();
}
function checkAch(){
  ACH.forEach(function(a){
    if(!S.ach[a[0]]&&a[1]()){S.ach[a[0]]=true;say(t("a.got",[t("a."+a[0]+".n")]),false,3600);snd("ach")}
  });
}

/* ---------- События, настроение, клиенты ---------- */
var modal=null,evT=70+Math.random()*50,cliT=6,clientT=0,moodTmp=null,lastBase="neutral",bubUntil=0,cbUntil=0,lastCli=0,cliPitch=1,cliGrumpy=false;
function babble(txt,pitch){
  if(!ensureAC())return;
  var n=Math.min(10,Math.max(3,Math.round(txt.length/1.4)));
  for(var i=0;i<n;i++)tone((170+Math.random()*110)*pitch,0.07,i*0.08,"square",0.03);
}
function speak(txt,pitch,rate){
  return; /* голоса персонажей отключены */
  if(!S.voice)return;
  var clean=txt.replace(/…/g,"").replace(/-/g," ");
  try{
    var ss=window.speechSynthesis;
    if(ss&&window.SpeechSynthesisUtterance){
      var u=new SpeechSynthesisUtterance(clean),vs=ss.getVoices(),found=null;
      u.lang={ru:"ru-RU",uk:"uk-UA",en:"en-US"}[S.lang];u.pitch=Math.max(0.1,Math.min(2,pitch));u.rate=rate||1.05;u.volume=0.9;
      for(var i=0;i<vs.length;i++){if(vs[i].lang.toLowerCase().indexOf(S.lang)===0){found=vs[i];break}}
      if(vs.length&&!found){babble(clean,pitch);return}
      if(found)u.voice=found;
      ss.cancel();ss.speak(u);return;
    }
  }catch(e){}
  babble(clean,pitch);
}
var XP={
 n:["О, наконец-то! Я уже состарился.","Пакет не мятый? Ну ладно.","Оставьте у двери. Хотя вы уже тут.","А соус положили?","Сдачи нет, есть только спасибо.","Вы быстрее моего интернета!","Я заказывал это вчера? Неважно.","Тихо, ребёнок спит!"],
 w:["Вы от инопланетян? Пароль скажите.","Мой кот говорит, что вы опоздали.","Я не одет. И не буду.","Поставьте посылку и спойте.","Это пицца? Я заказывал смысл жизни.","За вами следят голуби. Я предупредил.","Я тут не живу. Но давайте сюда.","Понюхайте дверь. Чем пахнет? Вот и я не знаю."],
 r:["Да пошёл ты нахуй со своей доставкой!","Где тебя носило, блядь?!","Нахуй иди, всё уже остыло!","Ты чё, пешком из Китая шёл, блядь?","Заебал звонить, я слышу!","Чаевые? Хуй тебе, а не чаевые.","Опять эта хуйня мятая!","Съебись с коврика!"]};
function extraPhrase(){var r=Math.random(),a=XP[r<(S.adult?(cliGrumpy?.75:.15):0)?"r":r<.55?"w":"n"];var x;do{x=a[Math.floor(Math.random()*a.length)]}while(x===lastXP);return lastXP=x}
var lastXP="";
function replyButtons(){
  var sc=$("scene");if(!sc||$("reply"))return;
  var d=document.createElement("div");d.id="reply";
  d.style.cssText="position:absolute;left:8px;right:8px;bottom:8px;display:flex;gap:8px;z-index:7";
  [[L3("😊 Вежливо","😊 Ввічливо","😊 Be polite"),true],[L3("😤 Огрызнуться","😤 Огризнутися","😤 Snap back"),false]].forEach(function(o){
    var b=document.createElement("button");b.type="button";b.textContent=o[0];
    b.style.cssText="flex:1;min-height:44px;border:0;border-radius:12px;background:#fff;color:#1c1c1a;font-weight:800";
    b.onclick=function(){
      d.remove();
      var c=$("cbubble");if(c){c.classList.remove("on");c.textContent=""}cbUntil=0;
      setTimeout(function(){var me=$("bubble");if(me)me.classList.remove("on")},2300);
      if(o[1]){addRate(.03);showBubble(L3("Хорошего вам дня!","Гарного вам дня!","Have a nice day!"),2200)}
      else if(Math.random()<.25){var tip=Math.max(1,Math.round(netNow()));S.money+=tip;S.total+=tip;showBubble(L3("Сам такой! С наступающим!","Сам такий! З прийдешнім!","Same to you! Happy New Year!"),2200);say(L3("Клиент зауважал: +","Клієнт заповажав: +","The client respects that: +")+fmt(tip)+" $")}
      else{addRate(-.08);showBubble(L3("Сам туда иди, начальник!","Сам туди йди, начальнику!","Go there yourself, boss!"),2200);say(L3("Рейтинг упал","Рейтинг упав","Rating dropped"),true)}
      save();update();
    };
    d.appendChild(b);
  });
  sc.appendChild(d);setTimeout(function(){if(!d.parentNode)return;d.remove();var c=$("cbubble");if(c)c.classList.remove("on")},5000);
}
function clientSay(tip){if(!onShift)return;
  var cb=$("cbubble");if(!cb||Date.now()-lastCli<1800||!canTalk())return;lastCli=Date.now();
  var txt=t(tip?"cl.thx":cliGrumpy?"cl.g"+Math.floor(Math.random()*3):"cl."+Math.floor(Math.random()*5));
  if(!tip&&Math.random()<.75){txt=extraPhrase();if(XP.r.indexOf(txt)>=0)replyButtons()}cb.textContent=txt;cb.classList.add("on");cbUntil=Date.now()+2200;speak(txt,cliPitch,1);
}
var FACE='<g class="face"><ellipse class="ey" cx="1.6" cy="-40.6" rx="1.35" ry="1.6" fill="#fff"/><ellipse class="ey" cx="4.3" cy="-40.6" rx="1.2" ry="1.6" fill="#fff"/><path d="M.5 -42.9q1-.7 2.1-.2M3.6 -43.1q1-.5 1.9.2" fill="none" stroke="#5a3720" stroke-width=".6" stroke-linecap="round"/><circle class="ey" cx="1.6" cy="-40.4" r=".9" fill="#16202e"/><circle class="ey" cx="4.2" cy="-40.4" r=".9" fill="#16202e"/>'+
 '<path class="eh" d="M.7 -40.2q.9 -1.4 1.8 0M3.3 -40.2q.9 -1.4 1.8 0" fill="none" stroke="#16202e" stroke-width=".8" stroke-linecap="round"/>'+
 '<path class="el" d="M.7 -40.4h1.8M3.3 -40.4h1.8" fill="none" stroke="#16202e" stroke-width=".9" stroke-linecap="round"/>'+
 '<path class="fx br" d="M.4 -42.4l2.4 .9M5.4 -42.4l-2.4 .9" fill="none" stroke="#16202e" stroke-width=".9" stroke-linecap="round"/>'+
 '<path class="mo n" d="M1.8 -38.2q1.5 1.3 3 0" fill="none" stroke="#16202e" stroke-width=".8" stroke-linecap="round"/>'+
 '<path class="mo h" d="M1.4 -38.6q1.9 2.4 3.8 0z" fill="#7a2a2a" stroke="#16202e" stroke-width=".5" stroke-linejoin="round"/>'+
 '<path class="mo t" d="M1.4 -37.6q1 -.9 2 0t2 0" fill="none" stroke="#16202e" stroke-width=".8" stroke-linecap="round"/>'+
 '<path class="mo c" d="M1.2 -37.9l.9 -.9l.9 .9l.9 -.9l.9 .9l.9 -.9" fill="none" stroke="#16202e" stroke-width=".7" stroke-linejoin="round"/>'+
 '<ellipse class="mo w" cx="3.3" cy="-37.6" rx="1" ry="1.3" fill="#7a2a2a"/>'+
 '<path class="mo s" d="M1.6 -37q1.7 -2 3.4 0" fill="none" stroke="#16202e" stroke-width=".8" stroke-linecap="round"/>'+
 '<path class="fx sw" d="M7 -44q1.3 2.2 0 3.2q-1.3 -1 0 -3.2z" fill="#6cb6ff"/><circle class="fx cd" cx="5.6" cy="-38.8" r="1.5" fill="#7ab8ff" opacity=".75"/></g>';
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function r5(n){return Math.max(5,Math.round(n/5)*5)}
function setMood(m,ms,key){moodTmp={m:m,until:Date.now()+ms};if(key&&canTalk())showBubble(t(key),2600);applyMood()}
var talkAt=0;function canTalk(){if(S.quiet||Date.now()-talkAt<60000)return false;talkAt=Date.now();return true}
function showBubble(txt,ms){var b=$("bubble");if(!b)return;b.textContent=txt;b.classList.add("on");bubUntil=Date.now()+ms;speak(txt,1.15,1.1)}
function baseMood(){
  var v=vehicle(),sn=season().id,mi=missing().length;
  if(S.exh)return "tired";
  if(mi&&(sn==="winter"||sn==="autumn"))return "cold";
  if(mi&&sn==="summer")return "hot";
  if(S.pen&&S.pen.d>0)return "sad";
  return "neutral";
}
function applyMood(){
  var c=$("courier");if(!c)return;var m;
  if(moodTmp&&Date.now()<moodTmp.until)m=moodTmp.m;
  else{moodTmp=null;m=baseMood();if(m!==lastBase){if(m!=="neutral")showBubble(t("b."+m),2600);lastBase=m}}
  if(c.dataset.mood!==m)c.dataset.mood=m;
  var b=$("bubble");if(b&&bubUntil&&Date.now()>bubUntil){b.classList.remove("on");bubUntil=0}
  var cb=$("cbubble");if(cb&&cbUntil&&Date.now()>cbUntil){cb.classList.remove("on");cbUntil=0}
}
function swapClient(){
  clientT=0;var c=$("client");if(!c)return;c.classList.add("leave");
  setTimeout(function(){var c2=$("client");if(!c2)return;c2.classList.remove("got");c2.innerHTML=clientSprite();c2.classList.remove("leave");c2.classList.add("enter");void c2.offsetWidth;c2.classList.remove("enter")},380);
}
function spawnEvent(){
  var v=vehicle(),tr=trip(),ev;
  if(S.fresh<=0&&Math.random()<0.5){
    var rep=v.id==="foot"?60:r5(v.buy*0.05),nw=v.id==="foot"?200:r5(v.buy*0.6);
    ev={kind:"br",title:t("ev.br."+v.id+".t"),desc:t("ev.br.d"),opts:[
     {l:t("ev.fix"),s:t("ev.fixSub",[fmt(rep)]),cost:rep,fn:function(){S.money-=rep;penClear();say(t("ev.r.fixed",[fmt(rep)]));snd("buy");setMood("happy",1800)}},
     {l:t("ev.new"),s:t("ev.newSub",[fmt(nw),8]),cost:nw,fn:function(){S.money-=nw;S.fresh=8;penClear();say(t("ev.r.new",[fmt(nw)]));snd("buy");setMood("happy",2400,"b.happy")}},
     {l:t("ev.keep"),s:t("ev.keepSub",[35,3]),cost:0,fn:function(){penSet(3,0.65);say(t("ev.r.kept"),true);snd("bad");setMood("sad",2400,"b.sad")}}]};
  }else{
    var k=rnd(v.id==="foot"?["red","late"]:v.id==="bike"?["red","park","late"]:["speed","park","late"]);
    var amt=r5(Math.max(25,tr.net*(10+Math.random()*10))),lose=Math.round(amt*1.5);
    ev={kind:"fine",title:t("ev.fine."+k+".t"),desc:t("ev.fine."+k+".d"),amt:amt,opts:[
     {l:t("ev.pay"),s:t("ev.paySub",[fmt(amt)]),cost:amt,fn:function(){S.money-=amt;fineLog(amt);say(t("ev.r.paid",[fmt(amt)]));snd("buy");setMood("sad",2200,"b.sad")}},
     {l:t("ev.contest"),s:t("ev.contestSub",[fmt(lose)]),cost:0,fn:function(){
       if(Math.random()<0.45){say(t("ev.r.win"));snd("ach");setMood("happy",2400,"b.happy")}
       else{var l=Math.min(S.money,lose);S.money-=l;fineLog(l);say(t("ev.r.lose",[fmt(l)]),true);snd("bad");setMood("angry",2400,"b.angry")}}},
     {l:t("ev.ignore"),s:t("ev.ignoreSub",[25,2]),cost:0,fn:function(){penSet(2,0.75);say(t("ev.r.ign"),true);snd("bad");setMood("angry",2400,"b.angry")}}]};
  }
  showModal(ev);
}
var bT=80+Math.random()*60,mgRaf=0,modalAt=0;
function boostM(){return S.boost&&S.boost.t>0?S.boost.m:1}
function spawnBonus(){
  var m=rnd([1.5,2,2.5,3]),zw={"1.5":0.2,"2":0.15,"2.5":0.11,"3":0.08}[String(m)],dur=40,mm=String(m).replace(".",S.lang==="en"?".":",");
  showModal({kind:"bonus",title:t("bo.t"),desc:t("bo.d",[mm,dur]),opts:[
    {l:t("bo.start"),s:t("bo.startSub",[mm,dur]),cost:0,fn:function(){bonusGame(m,zw,dur,mm);return "keep"}},
    {l:t("bo.skip"),s:t("bo.skipSub"),cost:0,fn:function(){setMood("neutral",100)}}]});
}
function bonusGame(m,zw,dur,mm){
  var zl=0.06+Math.random()*(0.88-zw),done=false,pos=0,t0=0;
  function stopNow(){
    if(done)return "keep";
    done=true;cancelAnimationFrame(mgRaf);
    var hit=pos>=zl&&pos<=zl+zw;
    if(hit){S.boost={t:dur,m:m};qAdd("boost",1);snd("ach")}else snd("bad");
    showModal({kind:"bonus",quiet:true,title:t(hit?"bo.win":"bo.lose"),desc:hit?t("bo.winD",[mm,dur]):t("bo.loseD"),opts:[
      {l:t("bo.ok"),s:"",cost:0,fn:function(){setMood(hit?"happy":"sad",2400,hit?"b.happy":"b.sad")}}]});
    return "keep";
  }
  var track='<div class="mg"><div class="mgz" style="left:'+(zl*100)+'%;width:'+(zw*100)+'%"></div><div class="mga" id="mga"></div></div>';
  showModal({kind:"bonus",quiet:true,title:t("bo.t")+" ×"+mm,desc:t("bo.go"),custom:track,opts:[{l:t("bo.stop"),s:"",cost:0,fn:stopNow}],onShow:function(){
    var a=$("mga"),b=$("modal").querySelector("button");
    t0=performance.now();
    (function loop(){var e=(performance.now()-t0)/1000,ph=(e*0.9)%2;pos=ph<1?ph:2-ph;a.style.left=(pos*100)+"%";mgRaf=requestAnimationFrame(loop)})();
    b.addEventListener("pointerdown",function(ev){ev.preventDefault();stopNow()});
  }});
}
var CALLS=[["late",[.85,.5,.15]],["addr",[.8,.7,.2]],["cold",[.85,.4,.1]],["door",[.7,.65,.3]],["wrong",[.8,.35,.1]],["rude",[.6,.45,.35]],["dog",[.8,.5,.15]],["refund",[.75,.3,.05]]];
function hintK(p){return p>=.8?"hi":p>=.6?"mid":p>=.4?"fifty":p>=.2?"lo":"no"}
function spawnCall(){
  var sc=pick(CALLS),id=sc[0],P=sc[1],n=netNow(),comp=r10(n*rndN(25,40),10);
  function resolve(i,spent){
    S.money=Math.max(0,S.money-spent);qAdd("ev",1);
    var ok=Math.random()<P[i],ttl,dsc;
    if(ok){var tip=i>0?Math.round(n*rndN(4,8)):0;S.money+=tip;S.total+=tip;ttl=t("cl.ok");dsc=t("cl.okD")+(tip?" "+t("cl.tip",[fmt(tip)]):"");snd("tip")}
    else{
      S.strikes=(S.strikes||0)+1;addRate(-0.1);var fine=r10(n*rndN(40,70),10);S.money=Math.max(0,S.money-fine);fineLog(fine);snd("bad");
      if(S.strikes>=3){fineLog(S.money-Math.floor(S.money*0.75));S.money=Math.floor(S.money*0.75);S.pen={m:0.5,d:5};S.strikes=1;ttl=t("cl.fired");dsc=t("cl.firedD")}
      else{ttl=t("cl.bad");dsc=t("cl.badD",[fmt(fine),S.strikes])}}
    save();
    showModal({kind:"call",quiet:true,title:ttl,desc:dsc,opts:[{l:t("bo.ok"),s:"",cost:0,fn:function(){setMood(ok?"happy":"sad",2400,ok?"b.happy":"b.sad")}}]});
    return "keep";
  }
  var lbl=["cl.a","cl.b","cl.c"];
  var opts=lbl.map(function(k,i){return {l:t(k),s:(i===0?"−"+fmt(comp)+" "+t("cur")+" · ":"")+t("cl.h."+hintK(P[i])),cost:i===0?comp:0,fn:function(){return resolve(i,i===0?comp:0)}}});
  var ph='<div class="callbox"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg><span>'+t("cl.in")+'</span></div>';
  showModal({kind:"call",quiet:true,title:t("cl."+id+".t"),desc:t("cl."+id+".d"),custom:ph,opts:opts,onShow:function(){
    if(S.sound&&ensureAC()){tone(880,.15,0,"square",.04);tone(988,.15,.2,"square",.04);tone(880,.15,.6,"square",.04);tone(988,.15,.8,"square",.04)}}});
}
function showModal(ev){
  modal=ev;modalAt=Date.now();var m=$("modal");
  var h='<div class="evcard" role="dialog" aria-modal="true"><span class="evk '+ev.kind+'">'+t("ev.k."+ev.kind)+'</span><h3>'+ev.title+'</h3>'+(ev.amt?'<div class="evamt">−'+fmt(ev.amt)+' '+t("cur")+'</div>':'')+'<p>'+ev.desc+'</p>'+(ev.custom||"")+'<div class="list">';
  ev.opts.forEach(function(o,i){h+='<button class="b '+(i===0?"main":"plain")+'" data-act="ev:'+i+'"'+(o.cost&&S.money<o.cost?" disabled":"")+'>'+o.l+'<small>'+o.s+'</small></button>'});
  m.innerHTML=h+'</div></div>';m.hidden=false;if(!ev.quiet)snd(ev.kind==="bonus"?"ach":"bad");
  if(!ev.quiet)setMood(ev.kind==="fine"?"angry":ev.kind==="bonus"?"happy":"sad",60000,ev.kind==="fine"?"b.angry":ev.kind==="bonus"?"b.happy":"b.sad");
  if(ev.onShow)ev.onShow();
  var f=m.querySelector("button:not(:disabled)");if(f)f.focus();
}

/* ---------- Спрайты транспорта ---------- */
var SKIN="#f2c9a0",PANTS="#2b3a55",RED="#e5484d",SH='<ellipse cx="2" cy="0" rx="40" ry="3.6" fill="url(#vsh)"/>';
function person(x,y,helmet,sk,hand){
  var K=SKN[sk===undefined?S.skin:sk]||SKN.default,J=K.j||"var(--signal)",A=K.a||"var(--signal)",O="#23201a",H="#5a3720",
  hx=hand?hand[0]:6,hy=hand?hand[1]:-21,
  arm="M-1 -31Q"+(hand?hx*.35:-1)+" "+(hand?hy+1:-25)+" "+hx+" "+hy;
  function line(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
  return '<g transform="translate('+x+','+y+')">'+
    /* термосумка */
    '<rect x="-21" y="-38" width="15" height="20" rx="3.5" fill="#ffc244" stroke="#7a5200" stroke-width=".9"/><path d="M-21 -34.5v13q0 3.5 3.5 3.5h1.5v-19.5z" fill="#000" opacity=".12"/>'+
    '<rect x="-21" y="-38" width="15" height="5" rx="2.5" fill="#00a082"/>'+line("M-18 -36.6h9","#fff",".6")+
    '<circle cx="-13" cy="-26.5" r="4.6" fill="#fff"/><path d="M-12.6 -30l-3 4.4h2.4l-.9 3.6 3.6-4.8h-2.4z" fill="'+O+'"/>'+line("M-19 -21h11","#fff","1")+
    /* куртка */
    '<path d="M-5.5 -35q5.5 -2.5 11 0l1.3 15q0 2-2 2h-9.6q-2 0-2-2z" fill="'+J+'" stroke="'+O+'" stroke-width=".7" stroke-linejoin="round"/>'+
    '<path d="M-5.5 -35l-1.3 15q0 2 2 2h2.3v-17.6z" fill="#000" opacity=".14"/>'+
    line("M2 -34.5v16","rgba(0,0,0,.35)",".6")+'<circle cx="2" cy="-31.5" r=".7" fill="#fff"/>'+
    line("M-6 -23.5h12.3","#e9f6ff","1.4")+line("M3.5 -21.5h2.3","rgba(0,0,0,.4)",".7")+
    line("M-4.5 -35.5q1 8 -2 14",O,"1.7")+
    /* голова */
    '<rect x="-2" y="-37.5" width="4.5" height="3.5" fill="'+SKIN+'"/>'+line("M-3.5 -35.5q4 2.5 7.5 0",A,"2")+
    '<circle cx="0" cy="-41" r="5.7" fill="'+SKIN+'" stroke="#a8714a" stroke-width=".5"/>'+
    '<path d="M-5.7 -42q-.3 4 2.4 6q-.6-3 .9-6z" fill="'+H+'"/><ellipse cx="-2.3" cy="-39.8" rx="1.3" ry="1.7" fill="'+SKIN+'" stroke="#a8714a" stroke-width=".5"/>'+
    '<ellipse cx="1.2" cy="-38.3" rx="1.3" ry=".8" fill="#f2736b" opacity=".45"/>'+line("M5.3 -40.3q1.3 1.2 -.2 1.7","#a8714a",".6")+
    (helmet?'<path d="M-6.8 -41.5q0-7 7-7t6.6 6.4z" fill="'+RED+'" stroke="'+O+'" stroke-width=".6"/>'+line("M-4.5 -45q3-3 6.5-2","#fff",".9")+line("M-6.4 -42h13","#fff","1")+line("M-3.5 -41.5q1 4.5 5 6",O,".6")
      :'<path d="M-6.2 -42.2q0-6 6.2-6t6 6z" fill="#16202e"/><rect x="2" y="-43.6" width="8" height="2" rx="1" fill="#16202e"/>'+line("M-4 -45.5q3-2.5 6.5-1.5","#4a5b78",".8")+'<circle cx="1.5" cy="-45" r="1.2" fill="#ffc244"/>')+
    FACE+K.acc+
    /* рука */
    '<g'+(hand?'':' class="arm"')+'>'+line(arm,O,"5")+line(arm,J,"3.8")+'<circle cx="'+hx+'" cy="'+hy+'" r="2.4" fill="'+SKIN+'" stroke="#a8714a" stroke-width=".5"/></g></g>';
}
function skate(c){var O="#23201a";return '<path d="M-3.2 7.6h6v3.2q5.4 .4 5.8 3.2v1h-11.8z" fill="'+c+'" stroke="'+O+'" stroke-width=".7" stroke-linejoin="round"/><path d="M-3.2 7.6h6v1.6h-6z" fill="#2b2e34"/><path d="M0 10.2l3 1.4M.3 11.8l2.8-1.4" stroke="#fff" stroke-width=".6"/><path d="M-2.8 12.4h3.4" stroke="#ffc244" stroke-width="1.1" stroke-linecap="round"/><rect x="-3.8" y="14.6" width="12.4" height="2" rx="1" fill="#2b2e34"/>'+[-2.6,2.3,7.2].map(function(w){return '<circle cx="'+w+'" cy="18" r="2.35" fill="#ffc244" stroke="'+O+'" stroke-width=".7"/><circle cx="'+w+'" cy="18" r=".8" fill="#4a5059"/>'}).join("")}
function legs(x,y,sk8){function L(c,f){var h='<g class="'+c+'"><path d="M-2.8 -.5h5.6l-.3 6.5h-5z" fill="'+f+'" stroke="#1b2438" stroke-width=".6" stroke-linejoin="round"/><g class="knee"><path d="M-2.5 5.3h5l-.3 5.7h-4.4z" fill="'+f+'"/><path d="M-2.2 5.5q2 1 4.2 0" fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".6"/>'+(sk8?skate(sk8):'<path d="M-2.8 10h4.6q4.2 .6 3.8 3.6h-8.4z" fill="#fff" stroke="#23201a" stroke-width=".7" stroke-linejoin="round"/><path d="M-2.6 13.4h8.2" stroke="#23201a" stroke-width="1"/><path d="M-1 12h3.5" stroke="#ff6b5e" stroke-width=".9"/>')+'</g></g>';return sk8&&c==="leg b"?'<g transform="translate(-7,0)">'+h+'</g>':h}return '<g transform="translate('+x+','+y+')">'+L("leg b",PANTS)+L("leg","#3d4f72")+'</g>'}
function wheel(cx,cy,r){return '<g transform="translate('+cx+','+cy+')"><g class="spin"><circle r="'+r+'" fill="none" stroke="var(--fg)" stroke-width="2.6"/><path d="M'+(-r)+' 0H'+r+'M0 '+(-r)+'V'+r+'M'+(-r*.7)+' '+(-r*.7)+'L'+(r*.7)+' '+(r*.7)+'M'+(-r*.7)+' '+(r*.7)+'L'+(r*.7)+' '+(-r*.7)+'" stroke="var(--fg)" stroke-width="1"/></g></g>'}
function tire(cx,cy,r){var d="",i;for(i=0;i<6;i++){var a=i*Math.PI/3;d+="M0 0L"+(Math.cos(a)*r*.62).toFixed(1)+" "+(Math.sin(a)*r*.62).toFixed(1)}
  return '<g class="tire" transform="translate('+cx+','+cy+')"><circle r="'+r+'" fill="#141c28"/><circle r="'+r*.66+'" fill="#e8edf4" stroke="#8c99ab" stroke-width="1"/><g class="spin"><circle r="'+r*.62+'" fill="none"/><path d="'+d+'" stroke="#6b7789" stroke-width="1.5"/></g><circle r="'+r*.18+'" fill="#ffc244"/></g>'}
function sprite(id){
  var b='<svg viewBox="-48 -66 96 68" aria-hidden="true">'+SH;
  function pc(o){return (S.paint||{})[id]||o}
  if(id==="foot")b+=legs(0,-19)+person(0,0);
  if(id==="bike")b+=tire(-22,-9,10)+tire(22,-9,10)+
    '<path d="M-31 -13a9 9 0 0 1 18 0M13 -13a9 9 0 0 1 18 0" fill="none" stroke="var(--fg)" stroke-width="1.5"/>'+
    '<path d="M-22 -9L-5 -9L2 -23L18 -23L22 -9M-5 -9L10 -23M2 -23L0 -27" fill="none" stroke="'+pc("#00a082")+'" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>'+
    '<rect x="-5" y="-27" width="10" height="2.8" rx="1.4" fill="var(--fg)"/><path d="M17 -23L19 -29h6" fill="none" stroke="var(--fg)" stroke-width="2" stroke-linecap="round"/>'+
    '<rect x="-34" y="-28" width="12" height="9" rx="1.5" fill="#b07a3c" stroke="#6c4a1f" stroke-width="1.2"/><path d="M-28 -28v9" stroke="#6c4a1f" stroke-width="1"/><circle cx="24" cy="-24" r="1.8" fill="#ffe29a"/>'+
    legs(-1,-20)+person(-1,-3,true,undefined,[20,-26]);
  if(id==="escooter")b+=tire(-20,-7,7.5)+tire(20,-7,7.5)+
    '<path d="M-20 -8H14L20 -38h7" fill="none" stroke="'+pc("#00a082")+'" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<rect x="-17" y="-11.5" width="31" height="4.5" rx="2" fill="#2b3445"/><path d="M-14-10H11" stroke="#9b7bff" stroke-width="1.4"/><circle cx="27" cy="-37" r="2.8" fill="#fff6b0" stroke="#2b3445"/><path d="M-27-11a8 8 0 0 1 14 0" fill="none" stroke="#9b7bff" stroke-width="2.5"/>'+
    legs(-3,-23)+person(-3,-5,true,undefined,[25,-33]);
  if(id==="moped")b+=tire(-23,-8,9)+tire(23,-8,9)+
    '<path d="M-27 -13h27q9 0 11 -9" fill="none" stroke="'+pc("#d93a40")+'" stroke-width="3.6" stroke-linecap="round"/><path d="M22 -13l6 -19" fill="none" stroke="'+pc("#d93a40")+'" stroke-width="3.2" stroke-linecap="round"/>'+
    '<path d="M24 -30h7" stroke="var(--fg)" stroke-width="2.4" stroke-linecap="round"/><rect x="-15" y="-20" width="24" height="6" rx="3" fill="'+pc("#d93a40")+'"/><rect x="-14" y="-22" width="16" height="3" rx="1.5" fill="var(--fg)"/>'+
    '<path d="M-27 -13q-3 0 -4 -4" fill="none" stroke="'+pc("#d93a40")+'" stroke-width="3" stroke-linecap="round"/><circle cx="31" cy="-26" r="2.6" fill="#ffe29a"/><rect x="-36" y="-37" width="17" height="14" rx="2" fill="var(--signal)" stroke="rgba(0,0,0,.4)" stroke-width="1.2"/><path d="M-36 -30h17" stroke="rgba(0,0,0,.3)" stroke-width="1"/>'+
    '<path d="M-32-12q2-10 13-9h13q5 8 13 7l9-16q6 0 7 6l-5 13q-2 3-6 3h-31q-10 0-13-4z" fill="'+pc("#d93a40")+'" stroke="#4a2208" stroke-width="1.2" stroke-linejoin="round"/><path d="M-27-17h18" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" stroke-linecap="round"/><rect x="-18" y="-24" width="20" height="4" rx="2" fill="#2b3445"/>'+
    legs(4,-26)+person(3,-8,true,undefined,[22,-22]);
  if(id==="car")b+='<path d="M-43 -10V-23q1-5 8-6l8-1L-16-45q2-3 6-3H11q4 0 7 3L29-30q13 2 15 9v11q0 3-4 3h-76q-7 0-7-3z" fill="'+pc("#3c7ac4")+'" stroke="#3b2a08" stroke-width="1.4" stroke-linejoin="round"/>'+
    '<path d="M-22-30L-13-43q1-1.5 3-1.5H-3V-30zM1-44.5H10q3 0 5 2.5L24-30H1z" fill="#bfe8ff" stroke="#3b2a08" stroke-width="1.2" stroke-linejoin="round"/><path d="M6-42l-6 10M12-40l-5 8" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>'+
    '<circle cx="11" cy="-35" r="4" fill="'+SKIN+'"/><path d="M7-36a4 4 0 0 1 8 0h3v1.6H7z" fill="#00a082"/>'+
    '<path d="M-1-29V-10M-22-29V-17" stroke="#3b2a08" stroke-opacity=".35" stroke-width="1"/><path d="M-43-19H44v4H-43z" fill="#00a082"/><path d="M-38-26H38" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-linecap="round"/><rect x="3" y="-26" width="7" height="2" rx="1" fill="#3b2a08"/>'+
    '<path d="M24-31h6v4h-4z" fill="#3b2a08"/><path d="M38-27q5 1 6 6h-6z" fill="#fff6b0" stroke="#3b2a08" stroke-width=".8"/><rect x="-43" y="-26" width="4" height="7" rx="1" fill="#e5383b"/>'+
    '<path d="M-14-48v-3M9-48v-3" stroke="#3b2a08" stroke-width="2"/><rect x="-18" y="-64" width="31" height="13" rx="3" fill="#00a082" stroke="#06382e" stroke-width="1.2"/><path d="M-18-59h31" stroke="#fff" stroke-opacity=".5"/><path d="M-1-61l-5 6h4l-2 5 6-7h-4z" fill="#ffc244"/>'+
    '<path d="M-37-10a13 13 0 0 1 26 0zM11-10a13 13 0 0 1 26 0z" fill="#3b2a08"/>'+tire(-24,-9,10)+tire(24,-9,10);
  function ln(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
  if(id==="rollers")b+=legs(1,-21,pc("#8257e6"))+'<g transform="rotate(6 0 -22)">'+person(0,-2,true)+'</g>';
  if(id==="ebike")b+=tire(-22,-9,10)+tire(22,-9,10)+ln("M-22 -9L-5 -9L2 -23L18 -23L22 -9M-5 -9L10 -23M2 -23L0 -27",pc("#2f80ed"),2.8)+ln("M17 -23L19 -29h6","#2b3445",2)+'<rect x="-1" y="-20" width="13" height="6" rx="2" fill="#2b3445"/><path d="M6-20l-3 3h3l-1 3 4-4H6z" fill="#ffd23f"/>'+legs(-1,-20)+person(-1,-3,true,undefined,[20,-26]);
  if(id==="cargo")b+=tire(-24,-9,10)+tire(33,-7,7.5)+ln("M-24 -9L-7 -9L0 -23L6 -9H33M0 -23L-2 -27",pc("#00a082"),2.8)+'<rect x="9" y="-24" width="19" height="15" rx="2" fill="#c58c5e" stroke="#6b4a2b" stroke-width="1.2"/><rect x="12" y="-31" width="12" height="8" rx="1.5" fill="#ffc244"/>'+legs(-7,-20)+person(-7,-3,true,undefined,[14,-25]);
  if(id==="van")b+='<path d="M-45 -10V-50q0-4 4-4H14q4 0 6 3l10 18 11 4q4 1 4 6v13z" fill="'+pc("#e0405a")+'" stroke="#3b2a08" stroke-width="1.4"/><path d="M13-49l11 17H8v-17z" fill="#bfe8ff"/><circle cx="14" cy="-37" r="4" fill="'+SKIN+'"/><rect x="-37" y="-45" width="34" height="17" rx="3" fill="#fff"/><path d="M-19-43l-5 7h4l-2 6 7-9h-4z" fill="#ffc244"/>'+tire(-27,-9,9)+tire(27,-9,9);
  if(id==="drone")b+=legs(-14,-19)+person(-14,0)+ln("M4 -52H40M12 -52v6M32 -52v6","#2b3445",2.4)+'<ellipse cx="5" cy="-55" rx="9" ry="2" fill="#8b929c"/><ellipse cx="39" cy="-55" rx="9" ry="2" fill="#8b929c"/><rect x="12" y="-49" width="20" height="9" rx="4" fill="'+pc("#3c7ac4")+'"/><circle cx="22" cy="-45" r="2.4" fill="#fff"/><rect x="15" y="-36" width="14" height="11" rx="2" fill="#ffc244"/>'+ln("M22 -40v4","#2b3445",1);
  return b+'</svg>';
}
/* объём: заливки превращаются в градиенты со светом со стороны солнца */
var VG={};
function vgrad(c){var id="vg"+c.replace(/\W/g,"");
  function st(o,m){return '<stop offset="'+o+'" style="stop-color:'+c+';stop-color:'+m+'"/>'}
  if(!VG[id]){VG[id]=1;$("vdefs").insertAdjacentHTML("beforeend",'<radialGradient id="'+id+'" cx=".66" cy=".26" r=".9">'+
    st(0,"color-mix(in srgb,"+c+",#fff 34%)")+st(.48,c)+st(1,"color-mix(in srgb,"+c+",#10131c 36%)")+'</radialGradient>')}
  return id}
function vol(h){return h.replace(/ fill="(#[0-9a-fA-F]{3,6}|var\(--[\w-]+\))"/g,function(m,c){return /^#(f+|0+)$/i.test(c)?m:' fill="url(#'+vgrad(c)+')"'})
  .replace(/ stroke="(#23201a|#3b2a08|#1b2438|#4a2208)"/g,'$& stroke-opacity=".45"')}
var _sprite=sprite,_client=clientSprite,_skins=skinsHTML;
sprite=function(id){return vol(_sprite(id))};
clientSprite=function(){return vol(_client())};
skinsHTML=function(){return vol(_skins())};
/* прохожие и машины на фоне */
function carSvg(c){
  function P(d,f,x){return '<path d="'+d+'" fill="'+f+'"'+(x||'')+'/>'}
  function L(d,k,w){return '<path d="'+d+'" fill="none" stroke="'+k+'" stroke-width="'+w+'" stroke-linecap="round"/>'}
  function C(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'}
  function W(x){var d='';for(var i=0;i<5;i++){var a=i*1.2566;d+='M'+x+' 25.5l'+(Math.cos(a)*3.4).toFixed(2)+' '+(Math.sin(a)*3.4).toFixed(2)}
    return C(x,25.5,6.2,'#14171c')+C(x,25.5,4,'#cfd5de')+'<g class="wl">'+C(x,25.5,3.6,'none')+L(d,'#5b6472',1.1)+'</g>'+C(x,25.5,1.1,'#343b46')}
  var van=Math.random()<.3,s='<svg viewBox="0 0 80 33" aria-hidden="true"><ellipse cx="40" cy="31" rx="40" ry="2.4" fill="url(#vsh)"/>';
  s+=P(van?'M3 25v-7q1-4 6-5l7-9q1-1 3-1h56q2 0 2 2v20q0 1.500-2 1.500H5q-2 0-2-1.500z':'M3 25v-6q.5-3.500 6-4.500l11-1.500 9-8q2-1.500 5-1.500h18q4 0 7 3l7 7q10 1 11 4.500v7q0 1.500-2 1.500H5q-2 0-2-1.500z',c);
  s+=van?P('M11 13l6.500-7.500h10V13z','#8fb6d1')+L('M31 6v18M54 6v18','rgba(0,0,0,.28)',.6):P('M23 13l7.500-7q1-.8 2.500-.8h9V13zM44 5.200h8q3 0 5 1.800l6 6H44z','#8fb6d1')+L('M24 14v10M43 6v18M61 15v8','rgba(0,0,0,.28)',.6);
  s+=C(van?22:36,9.6,2.3,'#e0b088')+P(van?'M18 13q4-4 8 0z':'M32 13q4-4 8 0z','#2b3445');
  s+=L(van?'M14 11l5-5':'M30 11l5-5M48 11l4-5','rgba(255,255,255,.7)',.9)+P('M19 11.500h4v3h-3z','#20252d')+L('M6 17.500q30-2 68 0','rgba(255,255,255,.5)',.8)+L('M30 16.500h3.500M49 16.500h3.500','#20252d',1.2);
  s+=P('M3 22h74v3q0 1.500-2 1.500H5q-2 0-2-1.500z','#2a3039')+P('M3.500 17q4-1 6 1.500l-6 1.500z','#fff4bd')+P('M74 16.500h3v4h-3z','#e5383b');
  s+=P('M10.500 26a7.500 7.500 0 0 1 15 0zM54.500 26a7.500 7.500 0 0 1 15 0z','#14171c');
  return s+W(18)+W(62)+'</svg>';
}
function walkerSvg(){
  function P(d,f){return '<path d="'+d+'" fill="'+f+'"/>'}
  var r=Math.random();
  if(r<.25){var cat=r<.12,f=pick(cat?['#8a8f99','#c9813a','#3a3a40']:['#a8743a','#d9b98a','#5a4332']);
    function lg(x,k){return '<g class="pl '+k+'" style="transform-origin:'+x+'px 21px">'+P('M'+(x-1.6)+' 20h3.400l-.6 9h2v2h-4z',f)+'</g>'}
    return '<svg class="an" viewBox="0 0 48 32">'+lg(13,'b')+lg(34,'')+P(cat?'M10 18q-9-1-7-13q1-2 2 0q-1 9 7 9z':'M11 16q-8-2-8-9q2-1 3 1q1 5 8 5z',f)+P('M9 18q1-6 9-6h13q7 0 7 7q-2 6-9 5H16q-7 0-7-6z',f)+lg(17,'')+lg(31,'b')+
      P('M32 14q0-8 7-8t7 7q0 2-3 2.500l-3 .5q-6 3-8-2z',f)+P(cat?'M34 8l1-6 4 4zM40 6l4-4 1 7z':'M35 7q-5 1-3 10q4 0 5-8z',f)+'<circle cx="41.500" cy="10.500" r="1" fill="#14171c"/><circle cx="45.800" cy="12.800" r="1" fill="#14171c"/></svg>'}
  var sk=pick(CSK),hair=pick(CHAIR),top=pick(CSH),pn=pick(CPANT),sh=pick(['#f4f4f2','#2a2d33','#7a4a2a']),fem=Math.random()<.45,bag=Math.random()<.35;
  function leg(k){return '<g class="th '+k+'">'+P('M16.500 42h7l-1.500 17h-4.500z',pn)+'<g class="kn '+k+'">'+P('M17.500 57h4.500l-.8 15h-3z',pn)+P('M17.800 70.500h4q4.500.5 5 4h-9z',sh)+'</g></g>'}
  function arm(k){return '<g class="am '+k+'">'+P('M18 24q3-2 4.500 0l-1 13h-3z',top)+'<g class="el">'+P('M18.500 36h3l-.3 10h-2.400z',top)+'<circle cx="20" cy="47.500" r="1.900" fill="'+sk+'"/></g></g>'}
  return '<svg class="hu" viewBox="0 0 40 78"><ellipse cx="20" cy="75" rx="13" ry="2.200" fill="url(#vsh)"/>'+arm('b')+leg('b')+leg('')+
    (bag?P('M16 26q-8 0-7 9t7 8z','#3d4a63'):'')+P('M14.500 27q0-5 5.500-5.500q6.500 0 6.500 6l-1.500 17h-9.500z',top)+P('M15.500 42h9.800v3.500h-9.800z',pn)+(fem?P('M15.500 41h10l2.500 13h-14z',pn):'')+
    P('M19 17h4v6h-4z',sk)+(fem?P('M22 6q-11-2-10 10l-1 10q6 2 8-3z',hair):'')+P('M15.500 13q0-7 6-7t6 6l1.500 3.500-1.800.6q0 4.5-4.500 4.5q-7 0-7.200-7.600z',sk)+
    P('M15 15q-2-11 7-11q7 0 6.500 7q-5 0-7-3q-1 4-4 4l-.5 4z',hair)+'<ellipse cx="25" cy="13.500" rx=".8" ry="1" fill="#1c222c"/><path d="M24 17.500q1.500.8 2.800 0" fill="none" stroke="#8a4a3a" stroke-width=".6"/>'+arm('')+'</svg>';
}
function petSvg(k){
  function P(d,f){return '<path d="'+d+'" fill="'+f+'"/>'}
  function E(x,y){return '<circle cx="'+x+'" cy="'+y+'" r="1.2" fill="#14171c"/>'}
  var h='<svg viewBox="0 0 40 32">';
  if(k==="🐢")return h+P('M8 26h5v4H8zM25 26h5v4h-5z','#6d9a4a')+P('M29 22q2-9 8-6q3 4-2 8z','#7fae58')+P('M4 27q1-17 15-17t15 17z','#4f6b34')+P('M12 25q1-10 7-10t7 10z','#7d8f3f')+E(35,19)+'</svg>';
  if(k==="🦜")return h+P('M10 30l8-13 4 4z','#2f6fd0')+P('M13 20q0-14 12-14q8 1 7 9q-2 11-12 11q-7 0-7-6z','#e5484d')+P('M16 17q9-4 11 3q-5 7-11 3z','#35a46a')+P('M30 9q8 1 5 8q-1-4-5-3z','#f2b134')+E(27,11)+P('M19 26h2v4h-2zM24 25h2v5h-2z','#8a7a5a')+'</svg>';
  var cat=k==="🐈",f=cat?"#c9813a":"#a8743a";
  return h+P(cat?'M9 25q-9-2-6-14q2-2 2 1q-1 9 8 8z':'M10 21q-8-1-8-9q2-1 3 2q2 4 8 4z',f)+P('M8 30q-2-14 9-14l9-3 3 17h-4l-2-8-5 3v5z',f)+P('M20 12q0-9 8-9t8 8q0 3-4 3l-3 3q-7 1-9-5z',f)+P(cat?'M21 7l1-7 5 4zM29 4l5-4 1 8z':'M23 5q-7 0-4 12q5-1 6-9z',cat?f:"#6c4a2a")+E(30,9)+E(35.5,11.5)+'</svg>';
}
function shops(){
  var a=[[20,"КАФЕ","КАВА","CAFE","#c8463d"],[160,"АПТЕКА","АПТЕКА","PHARMACY","#2f8a5f"],[300,"ПЕКАРНЯ","ПЕКАРНЯ","BAKERY","#b9771f"]];
  return a.map(function(q){var x=q[0],c=q[4];return '<g transform="translate('+x+',0)"><rect y="46" width="52" height="30" fill="#e6ded0"/><rect x="2" y="47" width="48" height="8" rx="1" fill="'+c+'"/><text x="26" y="53.3" text-anchor="middle" font-size="6.5" font-weight="700" fill="#fff">'+L3(q[1],q[2],q[3])+'</text><path d="M1 56h50l2 5H-1z" fill="'+c+'"/><path d="M9 56l-1 5M19 56v5M33 56v5M43 56l1 5" stroke="#fff" stroke-width="3"/><rect x="5" y="63" width="27" height="11" fill="#7fa3bd"/><rect x="37" y="63" width="10" height="13" fill="#5a4636"/><rect class="lit" x="5" y="63" width="27" height="11" fill="#ffd27a"/></g>'}).join("");
}
function props(){
  function R(x,y,w,h,c,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+c+'"/>'}
  function C(x,y,r,c){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
  var w=season().id==="winter",g=w?"#dfe8f2":season().id==="autumn"?"#c9822f":"#4f9a55",s='';
  [70,255].forEach(function(x){s+=C(x,25,5,g)+C(x+7,22,7,g)+C(x+15,25,5,g)+R(x-4,26,23,4,"#8a6a4a",1)});
  s+=R(112,19,28,3,"#a86f3d",1)+R(112,23,28,3,"#8d5a30",1)+R(115,22,2,8,"#2f333b")+R(135,22,2,8,"#2f333b");
  s+=R(192,18,7,12,"#d9363e",2)+R(190,21,11,3,"#b52a32",1)+C(195.500,17,3,"#d9363e");
  s+=R(318,17,10,13,"#2f7d68",2)+R(317,15,12,3,"#245f50",1)+R(321,21,4,1.500,"#cfeee3");
  s+=R(357,14,13,10,"#2f62b8",3)+R(362,24,3,6,"#2f333b")+R(359,18,9,1.500,"#fff");
  return vol(s);
}
function birds(){var s='';[[90,14],[104,20],[118,12],[520,18],[534,11]].forEach(function(a){s+='<path d="M'+a[0]+' '+a[1]+'q3-4 6 0q3-4 6 0" fill="none" stroke="#2b3445" stroke-width="1.300"/>'});return s}
var _clouds=cloudsHTML;cloudsHTML=function(){return _clouds().replace("</svg>",birds()+"</svg>")};
layersHTML=function(L){var q=window.__sight&&window.__sight();if(q)return tile(L.far(),80,"far")+tile(q,80,"mid")+tile("",30,"near");return tile(L.far(),80,"far")+tile(L.mid()+shops(),80,"mid")+tile(props(),30,"near")};
/* препятствия на дороге */
(function(){
  var K=[["Прыгай!","Стрибай!","Jump!",'<ellipse cx="22" cy="24" rx="20" ry="5" fill="#15171b"/><path d="M4 23q8-6 17-3t19 3" fill="none" stroke="#8a8f99" stroke-width="2"/>'],
    ["Прыгай!","Стрибай!","Jump!",'<ellipse cx="22" cy="24" rx="21" ry="5" fill="#5c8fbe"/><path d="M10 23h14M24 26h10" stroke="#dff1ff" stroke-width="1.5"/>'],
    ["Тормози!","Гальмуй!","Brake!",'<path d="M20 8h4v22h-4z" fill="#3a4049"/><rect x="15" y="0" width="14" height="20" rx="3" fill="#20242b"/><circle cx="22" cy="6" r="4" fill="#ff4d4f"/><circle cx="22" cy="14" r="4" fill="#4a4320"/>']];
  setInterval(function(){
    var sc=$("scene");
    if(!sc||document.hidden||paused()||sc.querySelector(".obst")||document.querySelector(".modal:not([hidden])")||$("home")||!sc.offsetWidth)return;
    var k=K[Math.floor(Math.random()*K.length)],o=document.createElement("div"),b=document.createElement("button");
    o.className="obst";o.innerHTML='<svg viewBox="0 0 44 32">'+k[3]+'</svg>';
    b.className="obtn";b.type="button";b.textContent=L3(k[0],k[1],k[2]);
    sc.appendChild(o);sc.appendChild(b);
    var w=sc.offsetWidth,c=$("courier"),front=c.offsetLeft+c.offsetWidth*.7,t0=performance.now(),done=false;
    function x(){return w-(w-front+60)*(performance.now()-t0)/3000}
    function end(ok){if(done)return;done=true;b.remove();
      if(ok){var g=Math.max(1,Math.round(netNow()*5));S.money+=g;S.total+=g;say("+"+fmt(g)+" $");
        if(k[0]==="Прыгай!")c.animate([{transform:"translateY(0)"},{transform:"translateY(-38px)"},{transform:"translateY(0)"}],{duration:650,easing:"ease-in-out"})}
      else{S.energy=Math.max(0,S.energy-3);say(L3("Не успел: −3 энергии","Не встиг: −3 енергії","Missed: −3 energy"),true)}
      save();update()}
    b.addEventListener("pointerdown",function(e){e.stopPropagation();e.preventDefault();var d=x()-front;end(d<70&&d>-40)});
    b.onclick=function(){if(!done){var d=x()-front;end(d<70&&d>-40)}};
    (function loop(){
      if(!o.isConnected){b.remove();return}
      var v=x();o.style.left=v+"px";
      if(v<front-40&&!done){done=true;b.remove()}
      if(v<-50){o.remove();return}
      requestAnimationFrame(loop)})();
  },17000);
  /* слабый телефон: отключаем размытие и тени */
  setTimeout(function(){var n=0,t0=performance.now();
    (function f(t){n++;if(t-t0<2000)requestAnimationFrame(f);else if(!document.hidden&&n/((t-t0)/1000)<38)document.body.classList.add("lite")})(t0)},4000);
})();
var CSK=["#f2c9a0","#e0b088","#c58c5e","#8d5a3a"],CHAIR=["#2b1d12","#6b4a2b","#c9a15a","#8a8f99","#b8442f","#16202e"],CSH=["#e5484d","#3c7ac4","#4a9a6a","#8a63c4","#e0a030","#d86aa0","#3fa7a7","#cfd6df"],
  CWALL=["#8f9db0","#b9a58f","#9db5a0","#b79bad","#a5b4c8"],CDOOR=["#b9c5d4","#d4b38a","#a7c9b0","#c9a7b8","#e0d6a8"],CPANT=["#2b3a55","#4a3a2b","#3a4a3a","#5a5a6a"];
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function clientSprite(){
  var sk=pick(CSK),hr=pick(CHAIR),sh=pick(CSH),pn=pick(CPANT),cap=pick(CSH),st=Math.floor(Math.random()*6),gl=Math.random()<.3,grumpy=Math.random()<.14,fem=(st===1||st===4),sn=season().id;
  if(sn==="winter")st=3;
  cliGrumpy=grumpy;cliPitch=fem?1.35+Math.random()*.25:.75+Math.random()*.35;
  var s='<svg viewBox="-31 -56 62 58" aria-hidden="true"><rect x="-27" y="-52" width="54" height="52" fill="'+pick(CWALL)+'"/><rect x="-27" y="-52" width="54" height="52" fill="url(#vbrick)"/><rect x="-28" y="-53" width="56" height="4" rx="1" fill="#e9e3d8"/><rect x="-27" y="-49" width="54" height="2" fill="rgba(0,0,0,.18)"/><rect x="-17" y="-43" width="34" height="43" rx="2" fill="#e9e3d8"/>'+
   '<rect x="-14" y="-40" width="28" height="40" fill="'+pick(CDOOR)+'" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/><rect x="-10" y="-36" width="20" height="14" rx="1.5" fill="#ffe2a8" stroke="rgba(0,0,0,.3)"/><path d="M0 -36v14M-10 -29h20" stroke="rgba(0,0,0,.25)"/><path d="M-8 -34l6 -1.5l-6 8z" fill="#fff" opacity=".45"/><rect x="-10" y="-18" width="20" height="14" rx="1.5" fill="rgba(0,0,0,.1)" stroke="rgba(255,255,255,.35)" stroke-width=".7"/><circle cx="11" cy="-19" r="1.3" fill="#d8b25a"/><rect x="-19" y="-2.5" width="38" height="2.5" rx=".8" fill="#a9a49b"/>';
  if(Math.random()<.5)s+='<rect x="-24" y="-46" width="9" height="10" fill="#cfe6f5" stroke="rgba(0,0,0,.25)"/><rect x="15" y="-46" width="9" height="10" fill="#cfe6f5" stroke="rgba(0,0,0,.25)"/>';
  if(Math.random()<.35)s+='<path d="M-16 -42h32l-3 -7h-26z" fill="'+pick(CSH)+'"/>';
  if(sn==="autumn"&&Math.random()<.6)s+='<path d="M-13 -39a13 13 0 0 1 26 0z" fill="'+pick(CSH)+'"/><path d="M0 -39V-24" stroke="#16202e" stroke-width="1"/>';
  if(Math.random()<.22)s+='<ellipse cx="19" cy="-4" rx="6" ry="3.4" fill="#a8743a"/><circle cx="25" cy="-7" r="3" fill="#a8743a"/><path d="M23 -10l-1 3l3 -1z" fill="#6c4a1f"/><rect x="14" y="-2" width="1.8" height="2.6" fill="#a8743a"/><rect x="22" y="-2" width="1.8" height="2.6" fill="#a8743a"/><path d="M13 -6q-4 -3 -3 -6" stroke="#a8743a" stroke-width="1.6" fill="none"/>';
  function P(d,c){s+='<path d="'+d+'" fill="'+c+'"/>'}
  function C(x,y,r,c){s+='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>'}
  function R(x,y,w,h,c,r){s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'}
  function L(d,c,w){s+='<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
  function arm(x,dx,cl){s+='<g'+cl+'>';L('M'+x+' -22q'+dx+' 4 '+dx+' 10',sh,3.8);C(x+dx,-11,2,sk);s+='</g>'}
  s+='<ellipse cx="0" cy="-.5" rx="11" ry="2" fill="rgba(0,0,0,.2)"/>';
  if(st===1)P('M-9 -35Q-10 -46 0 -45Q10 -46 9 -35L11 -22Q0 -18 -11 -22Z',hr);
  if(st===5){C(-6,-35,5,hr);C(6,-35,5,hr);C(0,-40,6,hr)}
  if(st===4)C(0,-43,3.6,hr);
  R(-5,-11,4.4,10,pn,2);R(.6,-11,4.4,10,pn,2);
  R(-6.5,-3,6.5,3.2,'#2b2d42',1.6);R(0,-3,6.5,3.2,'#2b2d42',1.6);
  R(-1.8,-28,3.6,5,sk,1);
  if(fem)P('M-5 -24Q0 -26 5 -24L9 -8Q0 -5 -9 -8Z',sh);
  else P('M-7.5 -21Q-7 -25 0 -25Q7 -25 7.5 -21L6.5 -9Q0 -7.5 -6.5 -9Z',sh);
  L('M-2.6 -24.6Q0 -22 2.6 -24.6','rgba(255,255,255,.7)',1);
  arm(-6,-3,' class="wave"');arm(6,3,'');
  C(-7.6,-33,2,sk);C(7.6,-33,2,sk);C(0,-33.5,8,sk);
  if(st===0||st===2)P('M-8.3 -34Q-9 -43 0 -42.5Q9 -43 8.3 -34Q6 -39 2 -38.5Q-4 -37 -8.3 -34Z',hr);
  if(st===1||st===4)P('M-8.2 -33Q-9 -42.5 0 -42Q9 -42.5 8.2 -33Q5 -39.5 -1 -38Q-5 -37 -8.2 -33Z',hr);
  if(st===5)P('M-7.6 -36Q-4 -43 0 -41Q4 -43 7.6 -36Q0 -40 -7.6 -36Z',hr);
  if(st===3){P('M-8.4 -36Q-8 -44 0 -44Q8 -44 8.4 -36Z',cap);R(-9,-37.6,18,3,cap,1.5);R(-9,-37.6,18,3,'rgba(255,255,255,.3)',1.5);C(0,-44.5,2.4,'#fff')}
  C(-3,-32.5,1.3,'#1d2233');C(3,-32.5,1.3,'#1d2233');C(-2.6,-33,.45,'#fff');C(3.4,-33,.45,'#fff');
  C(-5,-30,1.6,'rgba(240,110,110,.4)');C(5,-30,1.6,'rgba(240,110,110,.4)');
  if(gl){L('M-5.4 -32.5a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M.6 -32.5a2.4 2.4 0 1 0 4.8 0a2.4 2.4 0 1 0 -4.8 0M-.6 -32.8h1.2','#333',.6)}
  if(grumpy){L('M-4.8 -35.8l3 1M4.8 -35.8l-3 1','#1d2233',.8);L('M-2 -28q2 -1.5 4 0','#7a2a2a',.9)}
  else P('M-2.4 -29.4Q0 -25.6 2.4 -29.4Z','#8a2f35');
  return s+'</svg>';
}
function clientSpriteOld(){
  return '<svg viewBox="-31 -56 62 58" aria-hidden="true"><rect x="-26" y="-52" width="52" height="52" fill="var(--bld2)"/><rect x="-14" y="-40" width="28" height="40" fill="var(--bld)" stroke="var(--bld2)" stroke-width="1.5"/>'+
   '<circle cx="0" cy="-30" r="5.5" fill="'+SKIN+'"/><path d="M-6 -31a6 6 0 0 1 12 0z" fill="#6b4a2b"/><rect x="-6" y="-24" width="12" height="16" rx="3.5" fill="var(--season)"/>'+
   '<rect x="-4" y="-8" width="3.6" height="8" fill="'+PANTS+'"/><rect x="0.6" y="-8" width="3.6" height="8" fill="'+PANTS+'"/><rect class="wave" x="-10" y="-23" width="4" height="11" rx="2" fill="'+SKIN+'"/></svg>';
}

/* ---------- Районы города ---------- */
function R(i,s){var x=Math.sin(i*127.1+s*311.7)*43758.5453;return x-Math.floor(x)}
function win(wx,wy,seed){var lit=R(wx*3+wy,seed)>0.5;return '<rect x="'+wx+'" y="'+wy+'" width="4" height="5" fill="var(--bld2)"/>'+(lit?'<rect class="lit" x="'+wx+'" y="'+wy+'" width="4" height="5" fill="#ffd36b"/>':'')}
function hills(c1,c2){return '<path d="M0 70Q70 36 150 58T290 50T400 70V80H0Z" fill="var(--bld)" opacity="'+c1+'"/><path d="M0 74Q90 52 190 66T400 74V80H0Z" fill="var(--bld2)" opacity="'+c2+'"/>'}
function tree(x,base,sz){
  function c(dx,dy,r,cl){return '<circle class="'+cl+'" cx="'+(x+dx*sz)+'" cy="'+(base-dy*sz)+'" r="'+(r*sz)+'"/>'}
  var dots=[[-7,15],[-3,22],[2,15],[6,20],[9,11],[-9,10],[1,25]];
  return '<rect x="'+(x-1.6)+'" y="'+(base-13*sz)+'" width="3.2" height="'+(13*sz)+'" fill="#6b4a2b"/>'+c(0,17,10,"cr")+c(-6,12,7,"cr")+c(6,12,7,"cr")+
    '<g class="t-winter">'+c(0,23,5,"snow")+c(-7,16,3.5,"snow")+c(7,16,3.5,"snow")+'</g><g class="t-spring">'+dots.map(function(d){return c(d[0],d[1],1.8,"bloom")}).join("")+'</g><g class="t-summer">'+dots.slice(0,5).map(function(d){return c(d[0],d[1],1.6,"fruit")}).join("")+'</g><g class="t-autumn">'+c(-11,1,1.6,"leaf1")+c(8,1,1.6,"leaf2")+c(-3,0,1.4,"leaf2")+c(4,20,4,"leaf2")+'</g>';
}
function lamp(x){return '<rect x="'+(x-1)+'" y="8" width="2.4" height="22" fill="var(--bld2)"/><path d="M'+(x-6)+' 9h8" stroke="var(--bld2)" stroke-width="2"/><circle cx="'+(x-6)+'" cy="10" r="2.6" fill="#ffd36b"/>'}
var LOCS=[
 {id:"center",
  far:function(){var s='',x=0,i=0;while(x<400){var w=Math.min(22+R(i,1)*20,400-x),h=38+R(i,2)*40;s+='<rect x="'+x+'" y="'+(80-h)+'" width="'+w+'" height="'+h+'" fill="var(--bld)" opacity=".5"/>';x+=w+2;i++}return s},
  mid:function(){var s='',x=0,i=0;while(x<400){var w=Math.min(28+R(i,3)*16,400-x),h=36+R(i,4)*38,y=80-h;
    s+='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="var(--bld)"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="3" fill="var(--bld2)"/>';
    for(var wy=y+7;wy<72;wy+=9)for(var wx=x+5;wx<x+w-6;wx+=8)s+=win(wx,wy,5);
    if(R(i,6)>.6)s+='<rect x="'+(x+w/2-1)+'" y="'+(y-10)+'" width="2" height="10" fill="var(--bld2)"/>';
    x+=w+(i%3===0?4:1);i++}return s},
  near:function(){return lamp(40)+lamp(140)+lamp(240)+lamp(340)+'<rect x="196" y="12" width="3" height="18" fill="var(--bld2)"/><rect x="191" y="6" width="13" height="8" rx="2" fill="#222"/><circle cx="197.5" cy="9" r="1.8" fill="#e5484d"/><circle cx="197.5" cy="13" r="1.4" fill="#3cc46a" opacity=".4"/><rect x="92" y="22" width="7" height="8" rx="2" fill="#c4503c"/><rect x="300" y="22" width="14" height="8" rx="2" fill="var(--bld2)"/>'}},
 {id:"park",
  far:function(){return hills(.6,.5)},
  mid:function(){var s='<rect x="20" y="40" width="30" height="40" fill="var(--bld)" opacity=".7"/>';for(var x=24;x<380;x+=50)s+=tree(x+(R(x,1)*10),80,.9+R(x,2)*.5);return s},
  near:function(){var s='';[30,150,270].forEach(function(x){s+='<rect x="'+x+'" y="18" width="26" height="3" fill="#8a5a2b"/><rect x="'+(x+2)+'" y="21" width="2.4" height="9" fill="var(--bld2)"/><rect x="'+(x+21)+'" y="21" width="2.4" height="9" fill="var(--bld2)"/><rect x="'+x+'" y="11" width="26" height="2.4" fill="#8a5a2b"/>'});
    s+=lamp(100)+lamp(330);for(var i=0;i<6;i++){var bx=60+i*60;s+='<ellipse cx="'+bx+'" cy="29" rx="10" ry="6" fill="var(--leaf)" opacity=".9"/>'+(i%2?'<circle cx="'+(bx-3)+'" cy="25" r="1.6" fill="#e5484d"/><circle cx="'+(bx+4)+'" cy="27" r="1.6" fill="#ffd36b"/>':'')}return s}},
 {id:"market",
  far:function(){var s='',x=0,i=0;while(x<400){var w=Math.min(34+R(i,1)*16,400-x),h=22+R(i,2)*18;s+='<rect x="'+x+'" y="'+(80-h)+'" width="'+w+'" height="'+h+'" fill="var(--bld)" opacity=".55"/><path d="M'+x+' '+(80-h)+'l'+(w/2)+' -10l'+(w/2)+' 10z" fill="var(--bld2)" opacity=".55"/>';x+=w+1;i++}return s},
  mid:function(){var s='<path d="M0 22Q50 34 100 22T200 22T300 22T400 22" fill="none" stroke="var(--bld2)" stroke-width="1.4"/>';
    for(var i=0;i<6;i++){var x=8+i*65,cols=["var(--signal)","#fff"];s+='<rect x="'+(x+2)+'" y="40" width="2.6" height="40" fill="var(--bld2)"/><rect x="'+(x+43)+'" y="40" width="2.6" height="40" fill="var(--bld2)"/>';
      for(var k=0;k<6;k++)s+='<rect x="'+(x+k*8)+'" y="34" width="8" height="12" fill="'+(k%2?(i%2?"#e5484d":"#fff"):(i%2?"#fff":"var(--signal)"))+'"/>';
      s+='<rect x="'+x+'" y="62" width="48" height="5" fill="#8a5a2b"/><rect x="'+(x+4)+'" y="54" width="10" height="8" fill="#e5484d"/><rect x="'+(x+16)+'" y="55" width="9" height="7" fill="#6dbb78"/><circle cx="'+(x+34)+'" cy="58" r="4" fill="#ffb703"/><circle cx="'+(x+40)+'" cy="59" r="3.4" fill="#e5844a"/><rect x="'+(x+4)+'" y="67" width="40" height="13" fill="#6c4a1f" opacity=".7"/>'}
    return s},
  near:function(){var s='';for(var i=0;i<7;i++){var x=14+i*56;s+='<rect x="'+x+'" y="18" width="16" height="12" fill="#b07a3c" stroke="#6c4a1f" stroke-width="1"/><path d="M'+x+' 24h16" stroke="#6c4a1f"/>'+(i%2?'<ellipse cx="'+(x+30)+'" cy="23" rx="7" ry="3" fill="#8a5a2b"/><rect x="'+(x+23)+'" y="23" width="14" height="7" fill="#8a5a2b"/>':'<circle cx="'+(x+30)+'" cy="26" r="4" fill="#e5844a"/><circle cx="'+(x+36)+'" cy="27" r="3.4" fill="#e5484d"/>')}return s}},
 {id:"harbor",
  far:function(){return '<rect x="0" y="58" width="400" height="22" fill="#5b93c4" opacity=".55"/><path d="M0 62q10-3 20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0t20 0" fill="none" stroke="#fff" stroke-width="1" opacity=".5"/><path d="M60 58h46l-6 10H68z" fill="var(--bld2)"/><rect x="72" y="46" width="22" height="12" fill="var(--bld)"/><rect x="80" y="38" width="3" height="8" fill="var(--bld2)"/><rect x="330" y="30" width="8" height="40" fill="var(--bld)"/><rect x="328" y="26" width="12" height="6" fill="#e5484d"/><path d="M330 26h8l-4 -8z" fill="var(--bld2)"/>'},
  mid:function(){var s='',cols=["#c4503c","#3c7ac4","#d6a13a","#4a9a6a"],x=2;
    [0,1,2,3,4].forEach(function(i){var n=1+Math.floor(R(i,7)*3);for(var j=0;j<n;j++)s+='<rect x="'+x+'" y="'+(68-j*12)+'" width="28" height="11" fill="'+cols[(i+j)%4]+'" stroke="rgba(0,0,0,.25)" stroke-width="1"/><path d="M'+(x+7)+' '+(69-j*12)+'v9M'+(x+14)+' '+(69-j*12)+'v9M'+(x+21)+' '+(69-j*12)+'v9" stroke="rgba(0,0,0,.2)"/>';x+=32});
    s+='<path d="M200 80V26H252V80M194 26H272M252 26l16 -12v12" fill="none" stroke="var(--bld2)" stroke-width="3.4" stroke-linejoin="round"/><path d="M262 26v22" stroke="var(--bld2)" stroke-width="1.4"/><rect x="258" y="46" width="9" height="6" fill="#d6a13a"/>';
    s+='<path d="M300 80V36H340V80M296 36H392" fill="none" stroke="var(--bld2)" stroke-width="3" stroke-linejoin="round"/>';return s},
  near:function(){var s='<rect x="0" y="28" width="400" height="2" fill="#8a5a2b"/>';for(var i=0;i<5;i++){var x=30+i*80;s+='<rect x="'+(x-4)+'" y="18" width="8" height="12" rx="2" fill="#2d3a4d"/><ellipse cx="'+x+'" cy="18" rx="5" ry="2" fill="#4a5c75"/>'}
    s+='<path d="M30 20Q70 30 110 20" fill="none" stroke="#c9a566" stroke-width="1.6"/>';for(var j=0;j<3;j++)s+='<ellipse cx="'+(160+j*90)+'" cy="25" rx="6" ry="5" fill="#8a5a2b" stroke="#6c4a1f"/>';return s}},
 {id:"suburb",
  far:function(){return hills(.55,.5)},
  mid:function(){var s='',cols=["#d8b48c","#a9c4d8","#c8d8a9","#d8a9a9","#e0cf9a"];
    for(var i=0;i<4;i++){var x=6+i*98,c=cols[(i*2)%5];
      s+='<rect x="'+x+'" y="54" width="48" height="26" fill="'+c+'"/><path d="M'+(x-4)+' 54L'+(x+24)+' 36L'+(x+52)+' 54z" fill="#8b5a45"/><rect x="'+(x+36)+'" y="36" width="5" height="12" fill="#6f4a38"/><rect x="'+(x+20)+'" y="64" width="9" height="16" fill="#7a5a3c"/>'+win(x+7,60,8)+win(x+36,60,9);
      s+=tree(x+68,80,.75)}return s},
  near:function(){var s='<rect x="0" y="15" width="400" height="2.6" fill="#e8e2d4"/><rect x="0" y="23" width="400" height="2.6" fill="#e8e2d4"/>';for(var x=2;x<400;x+=9)s+='<path d="M'+x+' 30V13l2.6 -3l2.6 3V30z" fill="#f2eee2"/>';
    s+='<rect x="120" y="12" width="9" height="12" rx="2" fill="#e5484d"/><rect x="123" y="24" width="3" height="6" fill="var(--bld2)"/>';[60,200,330].forEach(function(x){s+='<ellipse cx="'+x+'" cy="27" rx="11" ry="6" fill="var(--leaf)"/>'});return s}},
 {id:"industry",
  far:function(){var s='',xs=[40,130,250,330];xs.forEach(function(x,i){s+='<rect x="'+x+'" y="18" width="12" height="62" fill="var(--bld)" opacity=".6"/><rect x="'+x+'" y="18" width="12" height="4" fill="#e5484d" opacity=".7"/>';
      for(var k=0;k<3;k++)s+='<circle class="smoke" cx="'+(x+6)+'" cy="14" r="6" fill="#9aa4b2" style="animation-delay:'+(-k*1.1-i*.4).toFixed(1)+'s"/>'});return s},
  mid:function(){var s='';[[4,70],[150,90],[270,66]].forEach(function(a,i){var x=a[0],w=a[1];s+='<rect x="'+x+'" y="44" width="'+w+'" height="36" fill="var(--bld)"/>';
      for(var k=0;k<Math.floor(w/22);k++)s+='<path d="M'+(x+k*22)+' 44l0 -10l22 10z" fill="var(--bld2)"/>';
      for(var wx=x+6;wx<x+w-10;wx+=12)s+=win(wx,54,i+11)+win(wx,64,i+12)});
    s+='<rect x="100" y="38" width="26" height="42" rx="3" fill="var(--bld2)"/><ellipse cx="113" cy="38" rx="13" ry="4" fill="var(--bld)"/><path d="M226 56h40v-12M226 60h40" stroke="var(--bld2)" stroke-width="3" fill="none"/><rect x="360" y="40" width="30" height="40" rx="3" fill="var(--bld2)"/><ellipse cx="375" cy="40" rx="15" ry="4" fill="var(--bld)"/>';return s},
  near:function(){var s='';for(var x=0;x<400;x+=16)s+='<path d="M'+x+' 28l8 0l-8 -6z" fill="var(--signal)" opacity=".0"/>';
    s+='<rect x="0" y="27" width="400" height="3" fill="#2d3a4d"/>';for(var x2=0;x2<400;x2+=12)s+='<path d="M'+x2+' 30l6 0l6 -3h-6z" fill="var(--signal)"/>';
    [40,180,310].forEach(function(x){s+='<rect x="'+x+'" y="12" width="12" height="15" rx="2" fill="#3c7ac4" stroke="rgba(0,0,0,.3)"/><rect x="'+x+'" y="16" width="12" height="2" fill="rgba(0,0,0,.3)"/>'});
    [100,250].forEach(function(x){s+='<path d="M'+x+' 27l6 -14l6 14z" fill="#ff8a3d"/><rect x="'+(x+3)+'" y="19" width="6" height="2" fill="#fff"/>'});
    s+='<rect x="340" y="18" width="22" height="9" fill="#b07a3c"/><rect x="340" y="14" width="22" height="3" fill="#8a5a2b"/>';return s}}
];
function tile(inner,h,cls){return '<svg class="layer '+cls+'" viewBox="0 0 800 '+h+'" preserveAspectRatio="none" aria-hidden="true"><g>'+inner+'</g><g transform="translate(400,0)">'+inner+'</g></svg>'}
function layersHTML(L){var q=window.__sight&&window.__sight();if(q)return tile(L.far(),80,"far")+tile(q,80,"mid")+tile("",30,"near");return tile(L.far(),80,"far")+tile(L.mid(),80,"mid")+tile(L.near(),30,"near")}
function cloudsHTML(){
  var c='';[[40,16,1],[210,26,.8],[330,12,1.1]].forEach(function(a){var x=a[0],y=a[1],s=a[2];c+='<g transform="translate('+x+','+y+') scale('+s+')"><ellipse cx="0" cy="0" rx="22" ry="7" fill="#fff"/><ellipse cx="12" cy="-5" rx="13" ry="7" fill="#fff"/><ellipse cx="-10" cy="-4" rx="10" ry="6" fill="#fff"/></g>'});
  return '<svg class="clouds" viewBox="0 0 800 46" preserveAspectRatio="none" aria-hidden="true"><g>'+c+'</g><g transform="translate(400,0)">'+c+'</g></svg>';
}
function decoHTML(){
 var g='',i,x,col=["#ff6b5e","#ffc244","#5b8def","#fff"];
 for(i=0;i<2;i++){x=i*400;
  g+='<g transform="translate('+x+',0)">'
  +'<path d="M60 70V16q0-7 10-7" fill="none" stroke="#4a5568" stroke-width="3"/><rect x="66" y="7" width="11" height="6" rx="3" fill="#4a5568"/><circle class="lit" cx="72" cy="16" r="11" fill="#ffe29a" fill-opacity=".55"/><circle cx="72" cy="13" r="3" fill="#ffe29a"/>'
  +'<g fill="var(--leaf)"><circle cx="135" cy="63" r="9"/><circle cx="147" cy="60" r="12"/><circle cx="159" cy="64" r="8"/></g>'
  +'<path d="M214 68h34M214 62h34M218 58v12M244 58v12" stroke="#9a6b3f" stroke-width="3" stroke-linecap="round"/>'
  +'<rect x="300" y="50" width="12" height="20" rx="4" fill="#e5484d"/><rect x="303" y="55" width="6" height="2" fill="#fff"/>';
  for(var k=0;k<6;k++){var fx=330+k*9;g+='<path d="M'+fx+' 70v-7" stroke="#3f8f5a" stroke-width="1.5"/><circle cx="'+fx+'" cy="62" r="2.6" fill="'+col[k%4]+'"/>'}
  g+='</g>'}
 return '<svg class="deco" viewBox="0 0 800 70" preserveAspectRatio="none" aria-hidden="true">'+g+'</svg>'
  +'<svg class="birds" viewBox="0 0 60 24" aria-hidden="true"><path d="M2 8q5-6 9 0q4-6 9 0M32 18q4-5 7 0q3-5 7 0" fill="none" stroke="#35415a" stroke-width="1.6" stroke-linecap="round"/></svg>'
  +'<div class="dust"><i></i><i></i><i></i></div>';
}
function sceneHTML(){
  return '<div class="scene" id="scene" data-veh="'+S.cur+'"><div class="sun"></div>'+cloudsHTML()+'<div class="layers" id="layers">'+layersHTML(LOCS[locIdx])+'</div>'+
   cityBadge()+decoHTML()+'<div class="road"></div><div class="traffic" id="traffic"></div><div class="client" id="client">'+clientSprite()+'</div><div class="courier" id="courier" data-mood="neutral">'+sprite(S.cur)+'</div><div class="parcel" id="parcel"></div>'+
   '<div class="puddles"><i></i><i></i><i></i></div><div class="precip"></div><div class="flash"></div><div class="rainchip" id="rainChip"></div><div class="night" id="night"></div><div class="bubble" id="bubble"></div><div class="bubble cb" id="cbubble"></div><div class="locchip">📍 <b id="locName">'+t("loc."+LOCS[locIdx].id)+'</b></div></div>';
}
function nextLocation(){
  var n=locIdx;while(n===locIdx)n=Math.floor(Math.random()*LOCS.length);locIdx=n;qAdd("locs",1);if(typeof sightOn!=="undefined")sightOn=!sightOn;
  var l=$("layers");if(!l||screen)return;
  l.classList.add("out");
  setTimeout(function(){var l2=$("layers");if(!l2)return;l2.innerHTML=layersHTML(LOCS[locIdx]);$("locName").textContent=t("loc."+LOCS[locIdx].id);l2.classList.remove("out")},380);
}
function spawnCar(){
  var tr=$("traffic");if(!tr||tr.children.length>1)return;
  var c=["#e5484d","#3c7ac4","#4a9a6a","#d6a13a","#8a63c4","#cfd6df"][Math.floor(Math.random()*6)],el=document.createElement("div");
  el.className="tcar";el.style.setProperty("--t",(2.2+Math.random()*1.4).toFixed(1)+"s");
  el.innerHTML=vol(carSvg(c));
  tr.appendChild(el);setTimeout(function(){el.remove()},4200);
}

/* ---------- Отрисовка ---------- */
function btn(label,sub,act,costv,cls,vid){
  return '<button class="b '+(cls||"")+'" data-act="'+act+'"'+(costv!=null?' data-cost="'+costv+'"':"")+(vid?' data-req="'+vid+'"':"")+'>'+label+(sub?'<small>'+sub+'</small>':"")+'</button>';
}
function tabOrders(){
  setCity();jobLast="";return sceneHTML()+'<div class="tapzone" id="tapzone" style="margin-top:12px">'+(onShift?'':'<button class="tap" id="shift"><span class="t1">'+L3("Начать смену","Почати зміну","Start shift")+'</span><span class="t2">'+L3("Заказы уже ждут 📦","Замовлення вже чекають 📦","Orders are waiting 📦")+'</span></button>')+'<button class="tap" id="tap"'+(onShift?'':' style="display:none"')+'><span class="t1">'+t("tap")+'</span><span class="t2" id="tapPay"></span></button></div>'+
  '<div id="xline"></div>'+ordHTML()+
  '<div class="rcard">'+
    '<div class="rtop"><span>⚡ '+L3("Энергия","Енергія","Energy")+'</span><b id="enPct"></b></div><div class="bar energy"><i id="enBar"></i></div>'+
    '<div class="autorow"><div><div class="lbl">'+t("auto.label")+'</div><div class="sub" id="autoSub"></div></div><label class="switch"><input type="checkbox" id="autoChk" aria-label="'+t("auto.label")+'"><span class="sw"></span></label></div>'+
    '<div class="rfoot"><span class="where" id="whereLine"></span><button type="button" id="bagBtn">🎒 '+L3("Рюкзак","Рюкзак","Backpack")+'</button></div>'+
  '</div>'+
  '<div class="where" id="bossLine"></div><div class="where" id="boostLine"></div><div class="where" id="strikeLine"></div><div class="where" id="penLine"></div>'+
  '<div class="card" id="jobs">'+jobHTML()+'</div>';
}
/* ---------- Кланы (нужен маршрут /clan на сервере) ---------- */
var CLAN_URL="https://tight-salad-f8a8rysak-top.dimau4804.workers.dev/clan",CLAN_MAX=30,clanData=null,clanAt=0,clanBusy=false;
function clanEsc(v){return String(v).replace(/[&<>"]/g,function(c){return "&#"+c.charCodeAt(0)+";"})}
function clanDraw(msg){
  var box=$("clanBox");if(!box)return;
  var c=clanData&&clanData.clan,h='<div class="cl-head">🛡 '+L3("Клан","Клан","Clan")+'</div>';
  var row=function(n,title,sub,right){return '<div class="cl-row"><i>'+n+'</i><div><b>'+title+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</div>'+right+'</div>'};
  if(c){
    h+='<div class="cl-hero"><b>'+clanEsc(c.name)+'</b><span>'+Number(c.members)+' / '+CLAN_MAX+' 👥 · '+fmt(Number(c.orders))+' 📦</span><em>'+L3("Код для друзей","Код для друзів","Invite code")+': '+clanEsc(c.code)+'</em></div>';
    (clanData.names||[]).forEach(function(m,k){h+=row(k+1,clanEsc(m.name),'','<strong>'+fmt(Number(m.orders))+' 📦</strong>')});
    h+='<button class="b plain" id="clLeave">'+L3("Выйти из клана","Вийти з клану","Leave clan")+'</button>';
  }else if(clanData){
    h+='<input id="clName" maxlength="20" placeholder="'+L3("Название клана","Назва клану","Clan name")+'"><button class="b main" id="clMake">'+L3("Создать клан","Створити клан","Create clan")+'</button>'+
      '<div class="cl-join"><input id="clCode" maxlength="8" placeholder="'+L3("Код клана","Код клану","Clan code")+'"><button class="b plain" id="clJoin">'+L3("Вступить","Вступити","Join")+'</button></div>';
  }else if(!msg)h+='<p class="muted">'+L3("Загрузка…","Завантаження…","Loading…")+'</p>';
  if(clanData&&clanData.list){
    h+='<div class="cl-sub">'+L3("Все кланы","Усі клани","All clans")+'</div>';
    if(!clanData.list.length)h+='<p class="muted">'+L3("Пока нет ни одного клана","Поки немає жодного клану","No clans yet")+'</p>';
    clanData.list.forEach(function(k,n){h+=row(n+1,clanEsc(k.name),Number(k.members)+'/'+CLAN_MAX+' 👥 · '+fmt(Number(k.orders))+' 📦',!c&&k.members<CLAN_MAX?'<button class="cl-go" data-join="'+clanEsc(k.code)+'">'+L3("Вступить","Вступити","Join")+'</button>':'')});
  }
  if(msg)h+='<p class="muted">'+msg+'</p>';
  box.innerHTML=h;
  var b;
  if(b=$("clMake"))b.onclick=function(){var v=$("clName").value.trim();if(v)clanCall("create",{name:v})};
  if(b=$("clJoin"))b.onclick=function(){var v=$("clCode").value.trim();if(v)clanCall("join",{code:v.toUpperCase()})};
  if(b=$("clLeave"))b.onclick=function(){clanCall("leave")};
  Array.prototype.forEach.call(box.querySelectorAll("[data-join]"),function(x){x.onclick=function(){clanCall("join",{code:x.getAttribute("data-join")})}});
}
function clanCall(act,extra){
  if(!TG||!TG.initData){clanDraw(L3("Кланы работают только при запуске через Telegram","Клани працюють лише при запуску через Telegram","Clans work only inside Telegram"));return}
  if(clanBusy)return;clanBusy=true;
  var body=Object.assign({init:TG.initData,act:act,orders:Math.floor(S.orders)},extra||{});
  fetch(CLAN_URL,{method:"POST",body:JSON.stringify(body)}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){
    clanBusy=false;clanAt=Date.now();clanData=d;
    clanDraw(d.error==="full"?L3("В клане уже 30 человек","У клані вже 30 людей","This clan is full"):d.error?L3("Не получилось, проверь код или название","Не вийшло, перевір код або назву","Failed, check the code or name"):"");
  }).catch(function(){clanBusy=false;clanDraw(L3("Кланы скоро заработают","Клани скоро запрацюють","Clans are coming soon"))});
}
function clanLoad(){if(clanData&&Date.now()-clanAt<30000)clanDraw();else{clanDraw();clanCall("get")}}
function tabCity(){
  return '<h2>'+t("tab.city")+' · '+cn(city())+'</h2><div class="btns"><button class="b plain" data-act="screen:map">'+X("map")+'</button></div>'+socialHTML()+'<div id="aMore"></div><div id="aWho"></div><div id="aFirm"></div><div id="aHood"></div>'+
  '<div class="list" style="margin-top:12px"><div class="stats"><div class="stat"><span>'+t("st.orders")+'</span><b id="sOrders">0</b></div><div class="stat"><span>'+t("st.bag")+'</span><b id="sBag">1</b></div><div class="stat"><span>'+t("st.tips")+'</span><b id="sTip">0%</b></div></div>'+
  '<div class="where" id="goalLine" style="font-weight:700"></div><div class="where" id="gearLine"></div></div><div style="margin-top:12px">'+lvlHTML()+'</div>';
}
function row(k,v){return '<div><dt>'+k+'</dt><dd>'+v+'</dd></div>'}
function mrow(k,pct,val){return row(k,'<span class="meter"><i style="width:'+Math.max(4,Math.min(100,Math.round(pct)))+'%"></i></span><span>'+val+'</span>')}
function vpicNew(v){
  function C(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'}
  function W(x,r){return C(x,126-r,r,"#22252a")+C(x,126-r,r*.68,"#c9ced6")+C(x,126-r,r*.55,"#4a5059")+C(x,126-r,r*.18,"#e8ebef")}
  function P(d,f){return '<path d="'+d+'" fill="'+f+'"/>'}
  function L(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
  function R(x,y,w,h,f){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="7" fill="'+f+'"/>'}
  var a="";
  function K(x,r){var s=W(x,r),cy=126-r;for(var i=0;i<6;i++){var t=i*Math.PI/6,dx=Math.cos(t)*r*.72,dy=Math.sin(t)*r*.72;s+=L("M"+(x-dx).toFixed(1)+" "+(cy-dy).toFixed(1)+"L"+(x+dx).toFixed(1)+" "+(cy+dy).toFixed(1),"#c9ced6",1.2)}return s+C(x,cy,r*.16,"#e8ebef")}
  function F(x,r,c){var cy=126-r;return L("M"+(x-r-5)+" "+cy+"A"+(r+5)+" "+(r+5)+" 0 0 1 "+(x+r+5)+" "+cy,c,5)}
  function B(x,y){return R(x,y,46,36,"#ffc244")+R(x,y,46,10,"#00a082")+L("M"+(x+8)+" "+(y+5)+"h30","#fff",1.5)+C(x+23,y+23,8,"#fff")+P("M"+(x+24)+" "+(y+17)+"l-5 7h4l-1 6 6-8h-4z","#23201a")+L("M"+(x+5)+" "+(y+32)+"h36","#fff",2)}
  function chain(x,y,to){return L("M"+x+" "+(y-9)+"L"+to+" 90M"+x+" "+(y+9)+"L"+to+" 98","#6b717c",2)+C(x,y,11,"#4a5059")+C(x,y,7,"#c9ced6")+L("M"+x+" "+y+"l12 15h10","#22252a",4)}
  if(v==="rollers")a=[48,174].map(function(x){return P("M"+x+" 22q20-6 38 0l2 36q6 8 36 14q20 6 18 26H"+(x-2)+"z","#8257e6")+P("M"+(x+2)+" 26q16-4 30 0v9H"+(x+2)+"z","#2b2e34")+L("M"+(x+6)+" 46l26 8M"+(x+32)+" 46l-26 8M"+(x+7)+" 62l30 8M"+(x+37)+" 62l-30 8","#fff",3)+R(x+1,76,54,11,"#ffc244")+C(x+48,81,3,"#4a5059")+P("M"+(x+66)+" 78q24 6 26 20h-28z","#5f3bb8")+L("M"+(x+5)+" 32v60","#b79cff",3)+R(x-4,97,100,9,"#2b2e34")+[8,32,56,80].map(function(d){return C(x+d,116,11,"#ffc244")+C(x+d,116,6,"#4a5059")+C(x+d,116,2,"#e8ebef")}).join("")+P("M"+(x-2)+" 90h-10v12h12z","#e5484d")}).join("");
  if(v==="ebike")a=K(92,32)+K(228,32)+F(92,32,"#22252a")+F(228,32,"#22252a")+chain(146,94,92)+L("M92 94H146L178 52H214L228 94M146 94L198 52M146 94L136 44","#2f80ed",8)+L("M150 88L193 53","#9cc6ff",2)+L("M214 52L206 24h22M228 24q12 2 10 12","#22252a",6)+L("M228 24h-8","#e5484d",7)+P("M118 34h34q8 6-2 10h-30z","#22252a")+P("M152 82l30-26 12 10-30 26z","#2b3445")+P("M174 66l-9 12h7l-3 9 12-13h-7z","#ffd23f")+L("M78 58h44M92 94L122 58","#6b717c",4)+B(70,20)+C(232,48,7,"#fff3b0")+P("M238 44l36-8v26l-36-10z","rgba(255,243,176,.45)")+C(60,80,4,"#e5484d");
  if(v==="cargo")a=K(62,32)+K(266,26)+F(62,32,"#006b56")+F(266,26,"#006b56")+chain(112,94,62)+L("M62 94H112L100 42M112 94L156 66L164 102H266M102 56L156 66","#00a082",8)+L("M156 66L150 28h20","#22252a",6)+L("M150 28h-8","#e5484d",7)+P("M80 30h36q8 6-2 11H82z","#22252a")+P("M172 66H246L238 100H182Z","#c58c5e")+L("M175 76h68M178 87h62","#8a5a3b",3)+L("M196 67v32M222 67v32","#8a5a3b",2)+B(176,30)+R(224,42,24,24,"#e5484d")+L("M236 42v24M224 54h24","#fff",2)+L("M170 66h78","#6b4a2b",5)+C(252,72,6,"#fff3b0")+R(160,62,10,8,"#ffc244");
  if(v==="van")a=P("M20 108V22q0-10 10-10H206q10 0 15 8l30 48 34 12q11 4 11 16v12z","#e0405a")+P("M20 92H296v16H20z","#a82c42")+P("M206 24l28 44h-44V24z","#cdeaff")+P("M212 30l8 12-22 24h-8z","#fff")+C(210,54,9,"#e0a878")+P("M200 51q2-13 18-8l6 6h-23z","#00a082")+L("M184 20v84","#a82c42",3)+L("M236 70v34","#a82c42",2)+R(194,76,16,5,"#e8ebef")+R(36,30,136,52,"#fff")+L("M48 44h30M44 56h34M52 68h26","#ffc244",5)+P("M108 34l-18 24h14l-7 20 26-30h-15l9-14z","#ffc244")+R(124,42,38,28,"#00a082")+C(143,56,7,"#fff")+L("M30 12h170M50 6v6M180 6v6","#4a5059",4)+R(238,58,8,16,"#2b2e34")+P("M282 82q12 2 13 14h-15z","#fff3b0")+R(18,72,7,20,"#ffc244")+R(284,104,16,8,"#2b2e34")+R(12,104,16,8,"#2b2e34")+[76,244].map(function(x){return C(x,103,29,"#3b1a20")}).join("")+K(76,23)+K(244,23);
  if(v==="drone")a=L("M64 40L120 52M256 40L200 52","#2b2e34",9)+[64,256].map(function(x){return '<ellipse cx="'+x+'" cy="24" rx="54" ry="7" fill="#8b929c" opacity=".45"/>'+L("M"+(x-46)+" 22q24-6 46 2q22 8 46 2","#4a5059",4)+R(x-9,28,18,18,"#22252a")+C(x,24,5,"#e8ebef")}).join("")+P("M112 48q8-22 48-22t48 22l-6 24h-84z","#3c7ac4")+L("M124 44q14-12 36-12","#9cc6ff",4)+L("M118 66h84","#2c5f9e",4)+C(160,54,12,"#fff")+C(160,54,8,"#22252a")+C(163,51,2.5,"#7ec8ff")+C(122,58,4,"#59e39b")+C(198,58,4,"#e5484d")+L("M132 72L120 96h-14M188 72l12 24h14","#4a5059",4)+L("M148 72v14M172 72v14","#22252a",3)+B(137,84);
  return '<svg viewBox="0 0 320 140" width="100%" role="img">'+a+'</svg>';
}
function vpic(id){
 if(["rollers","ebike","cargo","van","drone"].indexOf(id)>=0)return vpicNew(id);
 function C(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'}
 function W(x,r){return C(x,126-r,r,"#22252a")+C(x,126-r,r*.68,"#c9ced6")+C(x,126-r,r*.55,"#4a5059")+C(x,126-r,r*.18,"#e8ebef")}
 function P(d,f){return '<path d="'+d+'" fill="'+f+'"/>'}
 function L(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
 function bag(x,y){return '<rect x="'+x+'" y="'+y+'" width="48" height="42" rx="7" fill="#ffc244"/><rect x="'+x+'" y="'+y+'" width="48" height="11" rx="5" fill="#e5a820"/>'+C(x+24,y+27,8,"#00a082")}
 var a={
 foot:L("M154 80L138 120M162 80L182 118","#2f3a4a",13)+L("M136 123h12M181 121h13","#22252a",8)+'<rect x="116" y="34" width="36" height="42" rx="8" fill="#ffc244"/>'+C(130,56,7,"#00a082")+L("M158 46L157 80","#00a082",27)+L("M163 48l15 19 14 3","#e0a878",8)+L("M164 47l8 11","#00a082",11)+C(163,20,13,"#e0a878")+P("M149 19q2-17 18-14q11 2 10 11h9v5h-37z","#00a082"),
 bike:[92,228].map(function(x){return '<circle cx="'+x+'" cy="94" r="30" fill="none" stroke="#22252a" stroke-width="6"/><circle cx="'+x+'" cy="94" r="25" fill="none" stroke="#c9ced6" stroke-width="2"/>'+L("M"+(x-24)+" 94h48M"+x+" 70v48M"+(x-17)+" 77l34 34M"+(x+17)+" 77l-34 34","#9aa1ab",1)+C(x,94,4,"#4a5059")}).join("")+L("M92 94H148L134 54 92 94M134 54H197L148 94M192 42L204 64 228 94","#00a082",5)+L("M134 54l-4-12","#4a5059",4)+L("M118 41h24","#22252a",7)+L("M192 42l-3-9h16q7 2 3 10","#22252a",5)+C(148,94,11,"none")+'<circle cx="148" cy="94" r="10" fill="none" stroke="#4a5059" stroke-width="4"/>'+L("M148 94l10 14h9","#22252a",4)+'<rect x="66" y="26" width="42" height="34" rx="7" fill="#ffc244"/>'+C(87,43,7,"#00a082")+L("M74 62h34L92 94","#4a5059",3),
 escooter:L("M100 109H202","#2b2e34",10)+L("M112 103H192","#00a082",4)+L("M222 107L200 30","#2b2e34",7)+L("M188 30h24","#22252a",7)+L("M200 108q4-18 22-18t20 14","#00a082",5)+L("M74 101q8-14 26-12","#00a082",5)+C(207,52,4,"#fff3b0")+'<rect x="156" y="48" width="42" height="36" rx="7" fill="#ffc244"/>'+C(177,66,7,"#00a082")+W(96,17)+W(222,17),
 moped:L("M82 108H58","#8b929c",7)+W(92,20)+W(232,20)+P("M58 94Q56 60 100 58H136Q158 60 160 92L162 104H122Q116 80 92 82Q70 82 66 98Z","#d93a40")+P("M156 96H202V106H158Z","#2b2e34")+P("M196 106Q200 74 210 40L226 36Q230 70 238 82L226 86Q212 90 208 106Z","#d93a40")+P("M210 82q22-16 46 8l-8 4q-18-14-38-2z","#b92d34")+P("M82 58q2-11 18-10h40q12 2 8 10z","#2b2e34")+L("M218 40l-4-14","#8b929c",7)+P("M200 26q12-14 30-4l-4 12h-20z","#d93a40")+L("M204 24h-16","#22252a",7)+C(229,29,5,"#fff3b0")+L("M72 74q28-10 70-2","#ff8a8f",3)+'<rect x="56" y="18" width="44" height="34" rx="7" fill="#ffc244"/>'+C(78,35,7,"#00a082")+L("M68 56h30","#4a5059",5),
 car:P("M30 100q0-24 26-28l38-6 26-26q6-6 18-6h52q14 0 24 10l26 26q40 4 46 16t2 22H34q-6-2-4-8z","#3c7ac4")+P("M108 66l22-21q4-3 10-3h20v24zM168 42h22q10 0 16 7l16 17h-54z","#cdeaff")+L("M164 68v34","#2c5f9e",2)+L("M176 78h14","#e8ebef",4)+P("M274 82q10 2 12 10h-14z","#fff3b0")+P("M30 90h9v12h-9z","#e5484d")+W(86,23)+W(230,23)}[id];
 return '<svg viewBox="0 0 320 140" width="100%" role="img"><ellipse cx="160" cy="127" rx="130" ry="6" fill="#000" opacity=".18"/>'+a+'</svg>';
}
function vbonus(id){var a={
  foot:["шанс чаевых +4%","шанс чайових +4%","tip chance +4%"],
  rollers:["шанс чаевых +3%","шанс чайових +3%","tip chance +3%"],
  bike:["усталость −10%","втома −10%","−10% tiredness"],
  ebike:["автодоставка на 10% быстрее","автодоставка на 10% швидше","auto delivery 10% faster"],
  escooter:["шанс чаевых +5%","шанс чайових +5%","tip chance +5%"],
  cargo:["доход +10% всегда","дохід +10% завжди","+10% pay always"],
  moped:["шанс чаевых +2%, в дождь доход +10%","шанс чайових +2%, у дощ дохід +10%","tip chance +2%, +10% pay in rain"],
  car:["снег на дороге не мешает","сніг на дорозі не заважає","road snow has no effect"],
  van:["автодоставка на 15% быстрее","автодоставка на 15% швидше","auto delivery 15% faster"],
  drone:["шанс чаевых +8%","шанс чайових +8%","tip chance +8%"]}[id];return a?L3(a[0],a[1],a[2]):""}
function tabVeh(){
  var h='<h2>'+t("v.title")+'</h2><div class="list">',maxNet=Math.max.apply(null,VEH.map(function(x){return tripFor(x).net}));
  VEH.forEach(function(v){
    v=Object.assign({},v,vp(v));
    var st=S.veh[v.id],cur=S.cur===v.id,b="",tr=tripFor(v),n=t("v."+v.id+".n");
    var dep=S.dep[v.id]||0,buyCost=st==="rent"?Math.max(0,v.buy-dep):v.buy;
    if(st&&!cur)b+=btn(t("b.ride"),"",'ride:'+v.id,null,"main");
    if(!st&&v.id!=="foot")b+=btn(t("b.rent"),t("rentSub",[fmt(v.rent),fmt(v.dep)]),'rent:'+v.id,v.rent+v.dep,"plain",v.id)+btn(t("b.buy"),fmt(v.buy)+" "+t("cur"),'buy:'+v.id,v.buy,"main",v.id);
    if(st==="rent")b+=btn(t("b.buyout"),fmt(buyCost)+" "+t("cur"),'buy:'+v.id,buyCost,"",v.id)+btn(t("b.ret"),"+"+fmt(dep)+" "+t("cur"),'return:'+v.id,null,"plain");
    var badge=cur?'<span class="pill now">'+t("v.riding")+'</span>':st==="own"?'<span class="pill good">'+t("v.own")+'</span>':st==="rent"?'<span class="pill">'+t("v.rented")+'</span>':"";
    var rq="";
    if(!st&&v.req){rq='<div class="reqs"><span class="muted">'+t("v.req")+'</span>';for(var k in v.req)rq+='<span class="req" data-rk="'+k+'" data-rn="'+v.req[k]+'">'+t("v.rq."+k,[fmt(v.req[k])])+'</span>';rq+='</div>'}
    var tun="";
    if(v.id!=="foot"){var tl=vl(v.id);
      if(st==="own")tun='<div class="tune"><div class="top"><b>'+t("tune.t")+'</b><span class="pill">'+t("lvl",[tl,TMAX])+'</span></div><p>'+t("tune.d",[tl*6,tl*3,tl*4])+(v.id!=="car"?" "+t("tune.next"):"")+'</p><div class="btns">'+(tl>=TMAX?'<span class="pill good">'+t("max")+'</span>':btn(t("b.up"),fmt(tcost(v.id))+" "+t("cur"),'tune:'+v.id,tcost(v.id),"plain"))+'</div></div>';
      else if(st==="rent")tun='<p class="where">'+t("tune.rent")+'</p>'}
    var rows=mrow(t("v.income"),tr.net/maxNet*100,"+"+fmtD(tr.net)+" "+t("cur"))+
      mrow(t("v.speed"),Math.min(100,v.spd/3.2*100),"×"+dec(v.spd,1))+
      mrow(t("v.tired"),v.en*100,dec(energyCost(v),1))+
      (v.fuel?mrow(t("v.fuel"),Math.min(100,v.fuel/12*100),fmtD(tr.fuel)+" "+t("cur")):row(t("v.fuel"),t("v.none")))+
      row(t("v.rent"),v.rent?fmt(v.rent)+" "+t("cur"):t("v.free"))+
      (v.dep?row(t("v.dep"),fmt(v.dep)+" "+t("cur")):"")+
      row(t("v.buy"),v.buy?fmt(v.buy)+" "+t("cur"):t("v.free"))+
      (disc(v.id)>0?row(t("v.disc"),"−"+Math.round(disc(v.id)*100)+"%"):"")+
      (v.buy?row(t("v.pay"),t("v.days",[Math.ceil(v.buy/v.rent)])):"");
    h+='<div class="card vcard v-'+v.id+(cur?" cur":"")+'"><div class="top"><h3>'+n+'</h3>'+badge+'</div>'+
      '<div class="vimg" data-veh="'+v.id+'">'+(v.id==="foot"?sprite(v.id):vpic(v.id))+'</div><p>'+t("v."+v.id+".d")+'</p><p><b>⭐ '+vbonus(v.id)+'</b></p>'+rq+'<dl class="rows">'+rows+'</dl>'+(window.__vx?window.__vx(v.id):"")+tun+(b?'<div class="btns">'+b+'</div>':"")+'</div>';
  });
  return h+'</div>';
}
function upDesc(u,l){
  if(u.id==="speed")return t("u.speed.d",[l*8]);
  if(u.id==="stam")return t("u.stam.d",[30+8*l,dec(1.2+0.25*l,2)]);
  if(u.id==="luck")return t("u.luck.d",[5+3*l]);
  if(u.id==="bag")return t("u.bag.d",[1+l,dec(1+0.25*l,2)]);
  return t("u.disp.d",[dec(1.6/(1+0.25*l),1)]);
}
function upCard(u,l,name,desc){
  var c=cost(u,l),maxed=l>=u.max;
  return '<div class="card"><div class="top"><h3>'+name+'</h3><span class="pill">'+t("lvl",[l,u.max])+'</span></div><p>'+desc+'</p>'+
   '<div class="btns">'+(maxed?'<span class="pill good">'+t("max")+'</span>':btn(t("b.up"),fmt(c)+" "+t("cur"),'up:'+u.id,c,"main"))+'</div></div>';
}
function tabUp(){
  var h='<h2>'+t("u.title")+'</h2><div class="list">';
  UP.forEach(function(u){h+=upCard(u,S.lv[u.id],t("u."+u.id+".n"),upDesc(u,S.lv[u.id]))});
  return h+'</div>';
}
function tabWear(){
  var cs=season().id,h='<h2>'+t("w.title")+'</h2><p class="where" style="margin:0 0 10px">'+t("w.note")+'</p><div class="list">';
  var off='',offN=0;CLOTH.forEach(function(c){
    var own=S.clothes[c.id],fits=c.season===cs;
    var pill=own?(fits?'<span class="pill good">'+t("w.fitsOwn")+'</span>':'<span class="pill good">'+t("w.owned")+'</span>'):(fits?'<span class="pill now">'+t("w.need")+'</span>':'<span class="pill">'+t("w.off")+'</span>');
    var card1='<div class="card'+(fits&&!own?" cur":"")+'"><div class="top"><h3>'+t("c."+c.id)+'</h3>'+pill+'</div><p>'+t("w.season",[t("s."+c.season+".n").toLowerCase()])+(own?" "+t("w.left",[seasonLeft()]):"")+'</p>'+
      (own?'<p>'+L3("Износ: ","Знос: ","Wear: ")+Math.round(wearOf(c.id))+'%'+(wearOf(c.id)>50?L3(". Оплата −10%",". Оплата −10%",". Pay −10%"):"")+'</p><div class="meter"><i style="width:'+Math.min(100,wearOf(c.id))+'%"></i></div>'+(wearOf(c.id)>=1?'<div class="btns">'+btn(L3("Зашить","Зашити","Repair"),fmt(fixCost(c))+" "+t("cur"),'fix:'+c.id,fixCost(c),"main")+'</div>':""):"")+
      (own||!fits?"":'<div class="btns">'+btn(t("b.buy"),fmt(clothCost(c))+" "+t("cur"),'cloth:'+c.id,clothCost(c),"main")+'</div>')+'</div>';
    if(fits||own)h+=card1;else{off+=card1;offN++}
  });
  if(offN)h+='<details class="offs"><summary>'+L3("Другие сезоны","Інші сезони","Other seasons")+' ('+offN+')</summary>'+off+'</details>';
  var l=S.lv.shoes,c2=cost(SHOES,l);
  h+='<div class="card"><div class="top"><h3>'+t("c.shoes")+'</h3><span class="pill good">'+t("w.any")+'</span></div><p>'+t("w.shoes",[l,SHOES.max,l*6])+'</p><div class="btns">'+
    (l>=SHOES.max?'<span class="pill good">'+t("max")+'</span>':btn(t("b.up"),fmt(c2)+" "+t("cur"),'up:shoes',c2,"main"))+'</div></div>';
  return h+'</div>'+gearHTML()+skinsHTML();
}
/* ---------- Отделы одежды ---------- */
var wearOpen="clo";
function dept(id,ico,color,title,sub,html){
  return '<details class="dept" data-dept="'+id+'" style="--dc:'+color+'"'+(wearOpen===id?" open":"")+'><summary><span class="dico">'+ico+'</span><span class="dt"><b>'+title+'</b><small>'+sub+'</small></span><span class="darr">▾</span></summary><div class="dbody">'+html.replace(/<h2[^>]*>.*?<\/h2>/,"")+'</div></details>';
}
var wear0=tabWear;
tabWear=function(){
  var all=wear0(),a=all.indexOf(gearHTML()),g=gearHTML(),sk=skinsHTML(),clo=all.slice(0,all.length-g.length-sk.length);
  var cnt=function(o){return Object.keys(o).filter(function(k){return o[k]}).length};
  var miss=missing().length;
  return '<h2>'+t("w.title")+'</h2><div class="wlook"><svg viewBox="-24 -58 48 60" aria-hidden="true">'+legs(0,-19)+person(0,0,false,S.skin)+'</svg><div><b>'+t("sk."+S.skin)+'</b><small>'+(miss?"⚠️ "+L3("Не хватает вещей по сезону: ","Бракує речей за сезоном: ","Missing seasonal items: ")+miss:"✅ "+L3("Одет по сезону","Вдягнений за сезоном","Dressed for the season"))+'</small></div></div>'+
    dept("clo","🧥","#3f8efc",L3("Одежда по сезону","Одяг за сезоном","Seasonal clothes"),L3("Куртки, обувь","Куртки, взуття","Jackets, shoes"),clo)+
    dept("gear","🎒","#ff8a3d",L3("Экипировка","Спорядження","Gear"),L3("Куплено: ","Куплено: ","Owned: ")+cnt(S.gear),g)+
    dept("skin","✨","#a26bfa",L3("Образы курьера","Образи кур’єра","Courier looks"),L3("Открыто: ","Відкрито: ","Unlocked: ")+cnt(S.skins),sk);
};
document.addEventListener("click",function(ev){
  var sm=ev.target.closest(".dept>summary");if(!sm)return;
  var d=sm.parentNode;wearOpen=d.open?"":d.getAttribute("data-dept");
  if(!d.open)[].forEach.call(document.querySelectorAll(".dept"),function(o){if(o!==d)o.open=false});
});
var lastVeh="",lastSi=-1,tabHooks=[];
function renderTab(){
  var m={orders:tabOrders,veh:tabVeh,up:tabUp,wear:tabWear,q:tabQuests,city:tabCity};
  if(!m[S.tab])S.tab="orders";
  document.body.classList.toggle("notorders",S.tab!=="orders");document.body.setAttribute("data-tab",S.tab);
  $("view").innerHTML=m[S.tab]();if(S.tab==="city")clanLoad();
  var tabs=$("tabs").children,ids=["up","veh","city","orders","wear","q"];
  for(var i=0;i<tabs.length;i++)tabs[i].setAttribute("aria-selected",ids[i]===(S.tab==="up"?"veh":S.tab)?"true":"false");
  lastVeh=S.cur;
  if(S.tab==="orders")bindOrders();
  tabHooks.forEach(function(f){f()});
  if(S.tab==="veh"||S.tab==="up"){var sw=function(id){var on=S.tab===id;return '<button type="button" class="b '+(on?"main":"plain")+'" aria-pressed="'+on+'" data-act="tab:'+id+'">'+t("tab."+id)+'</button>'};
    $("view").insertAdjacentHTML("afterbegin",'<div class="btns" style="margin-bottom:12px">'+sw("veh")+sw("up")+'</div>')}
  update();
}
var onShift=false,lastTap=Date.now();
function bindOrders(){
  var b=$("tap"),sh=$("shift");
  if(sh)sh.addEventListener("click",function(){onShift=true;lastTap=Date.now();sh.remove();b.style.display="";snd("buy")});
  b.addEventListener("pointerdown",function(e){if(!e.isTrusted)return;var r=b.getBoundingClientRect();doTrip(1,e.clientX||r.left+r.width/2,e.clientY||r.top+r.height/2,false);update()});
  b.addEventListener("click",function(e){if(e&&(e.detail||!e.isTrusted))return;doTrip(1,null,null,false);update()});
  $("bagBtn").addEventListener("click",function(){$("bag").click()});
  $("autoChk").addEventListener("change",function(e){S.auto=e.target.checked;S.autoT=0;if(S.auto){S.f.auto=true;snd("buy")}checkAch();save();update()});
}

/* ---------- Экраны ---------- */
function setScreen(s){
  screen=s;document.body.classList.toggle("inscreen",!!s);
  if(s==="top")loadTop();
  if(s)renderScreen();else{renderTab();window.scrollTo(0,0)}
}
function langBtn(code,name){return '<button class="b plain'+(S.lang===code?" sel":"")+'" data-act="lang:'+code+'" aria-pressed="'+(S.lang===code)+'">'+name+'</button>'}
function togRow(label,id,on){return '<div class="card"><div class="top" style="align-items:center"><h3>'+label+'</h3><label class="switch"><input type="checkbox" id="'+id+'" '+(on?"checked":"")+' aria-label="'+label+'"><span class="sw"></span></label></div></div>'}
var LAND={"o":"M2331 1631L2323 1635L2322 1638L2322 1641L2316 1645L2294 1652L2287 1658L2280 1658L2274 1662L2268 1664L2257 1665L2250 1671L2246 1671L2240 1673L2236 1671L2235 1672L2232 1666L2233 1662L2231 1658L2229 1649L2229 1647L2227 1646L2228 1645L2227 1641L2228 1638L2228 1634L2232 1630L2231 1628L2232 1624L2234 1622L2239 1624L2251 1623L2255 1624L2267 1625L2270 1628L2271 1628L2274 1626L2276 1623L2282 1615L2290 1611L2320 1606L2331 1631ZM2228 1659L2227 1658L2228 1658L2228 1659ZM2338 1673L2342 1672L2345 1673L2341 1675L2337 1676L2333 1674L2335 1672L2338 1673ZM1192 1708L1191 1709L1192 1708L1193 1708L1192 1708ZM1162 1688L1161 1690L1156 1690L1158 1688L1160 1689L1162 1688ZM1190 1711L1189 1710L1191 1709L1191 1710L1190 1711ZM1200 1714L1202 1717L1195 1722L1193 1724L1194 1728L1197 1728L1196 1730L1193 1732L1189 1733L1189 1738L1186 1740L1193 1748L1194 1751L1190 1755L1187 1755L1184 1757L1173 1760L1171 1764L1167 1761L1160 1761L1158 1759L1154 1759L1152 1757L1153 1760L1158 1764L1160 1775L1166 1776L1166 1778L1160 1781L1158 1785L1149 1789L1145 1793L1143 1790L1139 1792L1136 1792L1131 1788L1128 1776L1124 1772L1121 1772L1127 1766L1123 1761L1121 1755L1122 1747L1125 1741L1125 1738L1121 1737L1106 1739L1099 1730L1093 1729L1089 1730L1080 1729L1078 1726L1075 1725L1076 1718L1076 1716L1073 1713L1072 1709L1069 1707L1066 1708L1070 1702L1071 1694L1073 1691L1078 1687L1080 1683L1087 1681L1080 1684L1082 1687L1084 1689L1083 1689L1084 1693L1079 1701L1083 1709L1088 1708L1089 1706L1089 1702L1086 1697L1085 1692L1085 1690L1098 1686L1099 1684L1102 1684L1102 1682L1098 1683L1097 1680L1098 1678L1100 1677L1104 1684L1112 1685L1116 1688L1117 1692L1119 1694L1138 1693L1141 1697L1149 1699L1152 1698L1158 1695L1163 1694L1158 1694L1157 1693L1181 1692L1176 1694L1171 1694L1173 1697L1173 1699L1175 1697L1177 1702L1178 1701L1178 1701L1178 1700L1179 1700L1183 1703L1182 1701L1184 1701L1192 1706L1190 1708L1188 1714L1184 1714L1187 1716L1192 1714L1200 1714ZM2509 1333L2510 1333L2512 1334L2509 1336L2502 1343L2505 1344L2507 1344L2508 1346L2514 1348L2514 1345L2516 1345L2517 1343L2519 1347L2522 1347L2522 1349L2524 1349L2527 1351L2531 1352L2526 1356L2524 1355L2524 1358L2521 1357L2517 1361L2513 1359L2506 1360L2504 1357L2507 1353L2504 1349L2503 1351L2497 1354L2494 1353L2492 1355L2493 1360L2486 1361L2490 1362L2488 1362L2489 1364L2486 1365L2485 1369L2477 1368L2474 1370L2474 1373L2477 1374L2477 1376L2481 1377L2481 1383L2484 1386L2479 1394L2478 1399L2475 1398L2472 1398L2468 1397L2465 1397L2466 1388L2460 1386L2456 1386L2443 1376L2442 1376L2438 1374L2425 1363L2424 1359L2418 1348L2415 1346L2412 1347L2405 1347L2401 1344L2401 1340L2402 1339L2399 1337L2400 1334L2399 1332L2394 1332L2392 1329L2389 1329L2386 1326L2385 1327L2382 1328L2385 1332L2380 1330L2378 1334L2373 1335L2370 1338L2371 1345L2370 1346L2360 1345L2360 1295L2383 1288L2386 1287L2410 1304L2412 1307L2420 1316L2432 1314L2444 1315L2449 1313L2455 1319L2458 1325L2461 1323L2460 1336L2465 1336L2467 1347L2479 1347L2481 1349L2480 1352L2484 1355L2486 1355L2486 1351L2492 1344L2501 1339L2504 1335L2506 1336L2509 1333ZM2512 1364L2510 1364L2510 1362L2510 1361L2512 1362L2512 1364ZM1152 1619L1154 1620L1153 1620L1151 1620L1152 1619ZM1139 1612L1144 1613L1144 1614L1142 1616L1139 1617L1132 1617L1128 1617L1127 1613L1128 1612L1139 1612ZM1146 1616L1144 1616L1145 1615L1147 1615L1146 1616ZM1121 1616L1121 1616L1121 1616L1121 1616ZM1170 1615L1168 1615L1170 1614L1170 1615ZM986 1603L989 1603L988 1603L986 1603L986 1603ZM1153 1458L1152 1459L1152 1458L1153 1457L1153 1458ZM1081 1576L1080 1575L1081 1575L1081 1576ZM1077 1576L1078 1577L1077 1577L1077 1576ZM1780 1233L1780 1234L1778 1233L1778 1234L1778 1232L1780 1233ZM1775 1229L1775 1230L1774 1229L1775 1229ZM1756 1153L1754 1155L1752 1155L1754 1151L1756 1149L1756 1153ZM1773 1195L1767 1199L1764 1199L1761 1196L1758 1196L1759 1195L1756 1193L1751 1195L1749 1194L1747 1191L1759 1184L1760 1180L1759 1179L1759 1174L1753 1176L1757 1170L1762 1168L1766 1167L1769 1168L1768 1166L1769 1166L1771 1168L1773 1168L1771 1167L1769 1164L1771 1160L1770 1160L1770 1158L1771 1157L1772 1154L1771 1153L1768 1154L1764 1148L1765 1143L1767 1140L1770 1139L1764 1140L1760 1142L1757 1141L1755 1143L1752 1141L1751 1144L1750 1143L1748 1139L1749 1139L1753 1130L1751 1126L1751 1123L1752 1122L1754 1122L1752 1120L1752 1118L1748 1123L1748 1120L1749 1117L1746 1121L1746 1124L1744 1132L1743 1133L1743 1128L1745 1125L1744 1124L1744 1120L1748 1107L1743 1111L1741 1111L1740 1109L1739 1108L1743 1106L1741 1105L1744 1101L1744 1099L1742 1095L1744 1093L1743 1091L1744 1087L1748 1087L1746 1083L1747 1080L1750 1079L1749 1077L1750 1074L1752 1073L1753 1075L1755 1073L1756 1075L1761 1073L1767 1072L1770 1073L1768 1078L1760 1085L1760 1087L1761 1088L1759 1092L1766 1090L1779 1090L1782 1094L1774 1111L1767 1114L1771 1114L1773 1115L1773 1116L1766 1121L1762 1119L1764 1121L1770 1122L1774 1121L1779 1123L1783 1129L1788 1144L1793 1147L1799 1154L1798 1156L1801 1163L1797 1160L1793 1161L1797 1161L1803 1167L1804 1170L1800 1174L1803 1176L1806 1173L1813 1174L1817 1177L1817 1180L1816 1187L1812 1190L1813 1192L1808 1194L1809 1194L1809 1196L1804 1198L1809 1199L1814 1199L1814 1202L1810 1204L1810 1206L1808 1206L1803 1209L1798 1208L1792 1209L1786 1207L1787 1208L1785 1209L1780 1210L1780 1211L1780 1211L1776 1212L1770 1210L1766 1211L1763 1217L1758 1215L1753 1216L1749 1220L1746 1219L1744 1220L1743 1219L1751 1213L1754 1209L1755 1206L1757 1205L1758 1202L1769 1202L1776 1193L1773 1195ZM1758 1167L1760 1168L1759 1168L1756 1170L1756 1170L1754 1166L1757 1166L1758 1167ZM1774 1061L1773 1061L1775 1059L1776 1059L1774 1061ZM1790 1035L1788 1033L1789 1031L1790 1032L1790 1035ZM1787 1035L1788 1037L1789 1036L1789 1038L1787 1048L1787 1043L1786 1042L1783 1040L1786 1039L1786 1036L1784 1035L1786 1033L1787 1035ZM1792 1029L1792 1032L1791 1031L1791 1029L1792 1029ZM1768 1069L1766 1068L1766 1067L1768 1069ZM1771 1070L1770 1069L1771 1068L1771 1070ZM1769 1065L1772 1066L1772 1067L1768 1067L1768 1065L1767 1065L1767 1063L1769 1063L1769 1065ZM1773 1062L1772 1062L1770 1059L1773 1062ZM1749 1131L1747 1130L1747 1126L1748 1127L1749 1131ZM1742 1115L1737 1116L1739 1112L1737 1110L1739 1109L1742 1112L1742 1115ZM1739 1122L1739 1127L1737 1128L1737 1125L1735 1126L1736 1124L1739 1122ZM1740 1124L1739 1124L1740 1121L1743 1119L1740 1124ZM1738 1077L1737 1081L1734 1083L1736 1083L1736 1084L1730 1089L1729 1088L1731 1086L1729 1084L1730 1080L1733 1081L1732 1079L1738 1075L1738 1077ZM1737 1104L1736 1103L1737 1102L1737 1104ZM1739 1094L1739 1097L1743 1099L1740 1102L1740 1099L1737 1099L1736 1097L1733 1096L1732 1095L1734 1094L1734 1092L1736 1092L1736 1091L1738 1091L1739 1094ZM1728 1090L1729 1091L1728 1093L1727 1093L1725 1091L1728 1090ZM1728 1101L1726 1100L1726 1097L1726 1096L1727 1096L1728 1101ZM1726 1104L1725 1104L1725 1103L1726 1104ZM1738 1154L1733 1155L1734 1153L1730 1149L1726 1154L1721 1152L1719 1148L1722 1146L1721 1144L1724 1143L1726 1138L1728 1137L1729 1138L1731 1135L1739 1135L1743 1142L1741 1145L1744 1145L1745 1147L1745 1148L1743 1146L1743 1149L1744 1150L1744 1151L1742 1152L1740 1155L1738 1154ZM1789 1210L1787 1212L1785 1210L1787 1209L1789 1210ZM2363 1534L2364 1542L2361 1545L2360 1542L2358 1543L2358 1550L2359 1550L2360 1552L2355 1553L2355 1555L2351 1568L2327 1565L2326 1564L2316 1552L2316 1549L2318 1550L2319 1553L2322 1553L2326 1551L2339 1552L2344 1550L2347 1545L2359 1533L2361 1530L2362 1530L2361 1534L2363 1534ZM2333 1550L2332 1549L2334 1548L2333 1550ZM2339 1551L2336 1551L2338 1550L2339 1551ZM2360 1345L2370 1346L2371 1345L2370 1338L2373 1335L2378 1334L2380 1330L2385 1332L2382 1328L2385 1327L2386 1326L2389 1329L2392 1329L2394 1332L2399 1332L2400 1334L2399 1337L2402 1339L2401 1340L2401 1344L2405 1347L2412 1347L2415 1346L2419 1348L2424 1359L2425 1363L2438 1374L2442 1376L2443 1376L2456 1386L2460 1386L2466 1389L2465 1397L2458 1394L2456 1398L2451 1398L2448 1400L2445 1409L2440 1414L2431 1416L2431 1420L2427 1423L2423 1424L2420 1421L2415 1420L2412 1417L2411 1406L2403 1406L2399 1401L2395 1398L2393 1395L2388 1393L2383 1393L2380 1391L2374 1389L2372 1386L2364 1385L2363 1388L2354 1388L2349 1391L2347 1395L2342 1397L2339 1397L2338 1390L2339 1376L2337 1373L2333 1371L2332 1372L2332 1368L2336 1369L2335 1367L2335 1364L2330 1363L2330 1366L2328 1362L2327 1358L2329 1349L2331 1352L2336 1352L2339 1354L2344 1354L2343 1352L2347 1351L2347 1349L2341 1343L2338 1335L2332 1335L2330 1337L2328 1340L2329 1347L2325 1339L2331 1334L2341 1332L2349 1337L2354 1346L2360 1345ZM2060 1361L2057 1361L2059 1360L2060 1361ZM2215 1343L2218 1344L2219 1343L2225 1344L2226 1342L2228 1342L2232 1347L2234 1348L2236 1351L2237 1353L2236 1357L2237 1361L2239 1363L2244 1363L2248 1367L2246 1366L2244 1370L2240 1371L2243 1378L2243 1384L2245 1384L2242 1390L2246 1392L2246 1396L2248 1398L2248 1399L2246 1399L2243 1402L2241 1397L2237 1398L2228 1397L2225 1400L2224 1400L2222 1398L2215 1400L2207 1400L2194 1405L2188 1405L2182 1402L2174 1406L2171 1406L2167 1404L2165 1408L2166 1411L2164 1412L2163 1414L2162 1416L2159 1415L2160 1414L2158 1410L2162 1405L2160 1402L2154 1407L2147 1404L2137 1411L2128 1413L2124 1411L2120 1407L2114 1404L2110 1403L2106 1403L2106 1404L2104 1410L2102 1410L2097 1412L2092 1410L2090 1405L2088 1405L2083 1404L2080 1406L2081 1404L2075 1405L2080 1403L2082 1401L2073 1402L2073 1400L2075 1399L2072 1396L2071 1393L2072 1392L2072 1389L2063 1385L2064 1384L2064 1380L2066 1382L2067 1384L2067 1383L2069 1384L2071 1383L2069 1383L2068 1380L2070 1377L2068 1376L2069 1374L2067 1372L2069 1369L2061 1370L2061 1369L2062 1363L2067 1358L2073 1357L2075 1359L2077 1359L2078 1358L2077 1357L2079 1356L2080 1356L2080 1358L2090 1358L2088 1356L2090 1355L2098 1353L2094 1352L2091 1351L2090 1350L2091 1347L2113 1348L2115 1345L2123 1340L2134 1336L2147 1337L2150 1336L2152 1336L2151 1338L2153 1340L2156 1341L2161 1341L2162 1344L2164 1346L2168 1345L2171 1347L2184 1351L2194 1348L2198 1350L2203 1350L2211 1346L2215 1343ZM2080 1337L2080 1338L2082 1342L2091 1347L2090 1350L2082 1349L2075 1350L2073 1354L2068 1356L2062 1362L2063 1359L2068 1355L2061 1355L2060 1353L2063 1350L2063 1347L2066 1344L2066 1342L2063 1340L2066 1337L2072 1335L2075 1337L2080 1337ZM1915 1448L1915 1457L1903 1466L1901 1468L1902 1476L1899 1481L1895 1483L1890 1461L1883 1456L1881 1449L1877 1447L1875 1440L1875 1437L1882 1429L1884 1423L1882 1416L1883 1411L1884 1409L1882 1407L1886 1403L1886 1402L1891 1399L1897 1397L1898 1397L1898 1400L1899 1398L1901 1398L1902 1399L1903 1404L1904 1405L1911 1400L1911 1403L1905 1410L1905 1411L1906 1415L1910 1418L1911 1423L1907 1430L1900 1436L1903 1441L1907 1442L1907 1444L1910 1443L1913 1446L1912 1447L1915 1448ZM1913 1429L1911 1430L1913 1428L1913 1429ZM1910 1441L1907 1441L1907 1440L1909 1439L1910 1440L1910 1441ZM1190 1698L1181 1699L1185 1697L1185 1694L1184 1692L1191 1691L1190 1693L1190 1698ZM1809 1689L1808 1696L1813 1700L1814 1706L1816 1709L1816 1730L1815 1730L1818 1737L1812 1739L1807 1735L1805 1731L1806 1726L1805 1725L1807 1717L1804 1712L1805 1711L1805 1706L1802 1705L1803 1704L1803 1703L1804 1697L1799 1693L1800 1689L1799 1688L1805 1690L1809 1689ZM2784 1721L2783 1722L2783 1718L2784 1719L2784 1721ZM2801 1592L2801 1593L2803 1592L2805 1594L2804 1598L2805 1601L2812 1601L2813 1607L2810 1612L2811 1615L2810 1622L2812 1622L2821 1615L2827 1619L2831 1617L2833 1613L2839 1614L2844 1620L2847 1623L2848 1633L2850 1636L2854 1638L2854 1640L2856 1641L2855 1646L2855 1653L2851 1656L2848 1654L2832 1655L2829 1657L2825 1663L2823 1663L2825 1672L2828 1675L2827 1678L2829 1682L2826 1677L2825 1678L2818 1673L2809 1672L2810 1664L2806 1663L2800 1665L2801 1668L2800 1672L2800 1677L2792 1696L2792 1702L2793 1707L2798 1707L2800 1714L2802 1715L2805 1728L2803 1724L2803 1723L2802 1722L2802 1724L2804 1728L2810 1731L2815 1731L2821 1737L2819 1742L2817 1742L2816 1741L2811 1744L2810 1742L2811 1737L2809 1737L2808 1735L2803 1734L2803 1733L2801 1735L2797 1731L2797 1729L2796 1728L2796 1726L2794 1726L2787 1717L2786 1716L2784 1718L2782 1715L2782 1712L2787 1698L2788 1693L2792 1688L2796 1681L2794 1674L2791 1669L2791 1662L2786 1655L2782 1649L2782 1646L2786 1644L2786 1637L2788 1636L2789 1634L2788 1634L2787 1634L2784 1628L2777 1619L2776 1614L2775 1613L2774 1612L2777 1611L2778 1602L2780 1598L2784 1599L2789 1598L2791 1595L2795 1594L2795 1592L2797 1592L2799 1591L2801 1592ZM2801 1704L2801 1705L2799 1705L2800 1704L2801 1704ZM2791 1724L2791 1725L2790 1724L2791 1724ZM2478 1399L2479 1394L2484 1386L2481 1383L2481 1377L2477 1376L2477 1374L2474 1373L2474 1370L2477 1368L2485 1369L2486 1365L2489 1364L2488 1362L2490 1362L2486 1361L2493 1360L2492 1355L2494 1353L2497 1354L2504 1349L2507 1353L2504 1358L2506 1360L2510 1360L2505 1364L2505 1362L2500 1360L2495 1362L2495 1364L2493 1364L2493 1369L2505 1368L2508 1371L2514 1368L2515 1369L2515 1370L2517 1370L2518 1372L2520 1371L2522 1373L2526 1371L2536 1370L2536 1373L2538 1376L2537 1378L2538 1381L2540 1382L2541 1380L2543 1380L2548 1383L2549 1394L2551 1396L2550 1398L2549 1398L2547 1396L2543 1396L2537 1398L2537 1396L2534 1395L2529 1398L2527 1401L2517 1405L2514 1400L2516 1390L2513 1390L2513 1385L2509 1383L2506 1384L2502 1390L2502 1394L2495 1394L2493 1400L2489 1397L2481 1402L2478 1399ZM2507 1365L2506 1366L2505 1364L2507 1365ZM2159 1415L2162 1416L2163 1414L2164 1412L2166 1411L2165 1408L2167 1404L2171 1406L2174 1406L2182 1402L2188 1405L2194 1405L2207 1400L2215 1400L2223 1398L2223 1400L2218 1406L2214 1407L2213 1409L2212 1413L2214 1418L2212 1422L2212 1429L2210 1433L2207 1434L2168 1458L2164 1457L2158 1453L2159 1451L2158 1446L2160 1443L2160 1441L2161 1440L2164 1440L2163 1439L2166 1435L2165 1433L2163 1432L2164 1430L2160 1430L2159 1421L2158 1419L2159 1415ZM1895 1258L1896 1259L1895 1265L1898 1266L1901 1268L1903 1266L1905 1268L1904 1273L1901 1272L1901 1277L1899 1276L1895 1276L1894 1274L1893 1274L1890 1283L1888 1281L1888 1280L1885 1277L1884 1274L1881 1277L1881 1278L1879 1281L1875 1281L1871 1282L1868 1278L1868 1275L1864 1275L1862 1276L1862 1278L1860 1279L1861 1277L1862 1272L1864 1270L1865 1267L1870 1262L1870 1260L1873 1260L1876 1257L1884 1257L1886 1257L1884 1256L1886 1255L1889 1257L1892 1256L1895 1258ZM1991 1087L1988 1090L1988 1094L1989 1096L1985 1100L1983 1103L1981 1104L1982 1103L1983 1101L1981 1098L1981 1093L1985 1087L1988 1087L1989 1086L1991 1087ZM1965 1116L1964 1117L1964 1115L1964 1111L1970 1097L1971 1097L1965 1116ZM1914 1064L1915 1067L1916 1067L1918 1059L1917 1054L1919 1048L1922 1047L1925 1043L1926 1036L1923 1025L1927 1024L1929 1018L1922 1010L1923 998L1921 991L1921 984L1922 983L1920 976L1922 972L1922 969L1927 961L1930 959L1940 959L1941 956L1941 949L1936 947L1945 930L1946 918L1945 910L1950 909L1955 905L1954 901L1964 886L1964 884L1961 877L1962 875L1965 873L1968 864L1973 859L1979 862L1982 856L1982 847L1984 846L2000 852L2002 849L2000 847L2002 843L2003 838L2001 834L2006 833L2009 835L2009 837L2020 847L2029 852L2031 855L2032 858L2033 858L2036 863L2035 865L2035 876L2037 877L2038 879L2036 882L2036 884L2040 892L2039 898L2037 901L2037 906L2040 911L2042 918L2039 918L2037 917L2032 918L2031 919L2027 916L2025 918L2024 916L2023 923L2021 922L2021 924L2019 924L2019 927L2016 927L2016 931L2014 929L2016 934L2011 941L2014 948L2015 949L2015 951L2010 956L2008 963L2002 968L1999 969L1997 972L1995 971L1995 973L1994 972L1990 977L1988 977L1989 978L1986 979L1985 981L1983 983L1985 983L1985 985L1982 987L1979 985L1979 990L1980 991L1978 993L1976 994L1974 993L1974 997L1976 999L1975 1001L1974 1007L1975 1011L1972 1010L1971 1013L1972 1031L1974 1032L1976 1032L1977 1035L1980 1034L1982 1037L1986 1040L1985 1042L1988 1044L1990 1049L1990 1050L1986 1054L1980 1058L1981 1059L1986 1057L1986 1059L1984 1059L1983 1063L1970 1072L1962 1072L1968 1073L1969 1075L1967 1076L1968 1080L1967 1086L1966 1086L1966 1088L1967 1094L1965 1098L1965 1102L1959 1118L1958 1119L1956 1118L1947 1119L1948 1120L1946 1120L1942 1124L1943 1129L1942 1132L1938 1131L1933 1133L1929 1131L1930 1125L1925 1116L1928 1116L1927 1113L1929 1113L1929 1110L1927 1109L1924 1105L1921 1095L1920 1095L1919 1090L1917 1090L1917 1085L1916 1084L1914 1082L1914 1078L1912 1077L1911 1065L1912 1064L1914 1064ZM1992 1086L1991 1087L1990 1086L1991 1085L1993 1085L1992 1086ZM1984 1065L1984 1063L1985 1063L1984 1065ZM1986 1056L1986 1054L1987 1055L1986 1056ZM1258 1746L1255 1750L1256 1755L1256 1759L1260 1764L1258 1769L1258 1772L1256 1775L1253 1777L1250 1774L1243 1776L1240 1775L1239 1777L1241 1780L1240 1782L1233 1780L1230 1775L1228 1771L1227 1766L1224 1766L1219 1759L1222 1753L1221 1751L1227 1750L1228 1748L1227 1747L1229 1740L1235 1741L1241 1742L1241 1743L1242 1740L1256 1741L1259 1742L1258 1746ZM2140 1758L2135 1762L2130 1761L2123 1763L2121 1765L2118 1762L2115 1763L2112 1762L2108 1765L2096 1754L2092 1756L2087 1755L2084 1757L2078 1754L2073 1747L2071 1743L2065 1739L2063 1735L2064 1733L2053 1726L2052 1722L2049 1718L2043 1717L2041 1713L2045 1711L2048 1702L2051 1696L2059 1695L2059 1698L2067 1705L2071 1703L2079 1704L2080 1706L2088 1706L2090 1704L2095 1702L2096 1699L2100 1697L2108 1702L2112 1702L2124 1688L2123 1682L2121 1679L2127 1679L2127 1677L2132 1677L2131 1683L2131 1692L2139 1698L2140 1701L2139 1704L2141 1705L2141 1713L2140 1715L2133 1715L2130 1721L2139 1725L2141 1728L2147 1733L2150 1741L2153 1745L2140 1758ZM2141 1705L2139 1704L2140 1701L2139 1698L2131 1692L2131 1683L2132 1677L2127 1677L2127 1679L2121 1679L2123 1682L2124 1688L2112 1702L2108 1702L2100 1697L2096 1699L2095 1702L2090 1704L2088 1706L2080 1706L2079 1704L2071 1703L2067 1705L2059 1698L2058 1695L2051 1697L2048 1702L2045 1711L2041 1713L2036 1712L2035 1708L2036 1706L2036 1701L2029 1690L2029 1686L2026 1683L2026 1679L2025 1678L2024 1672L2019 1672L2018 1671L2022 1665L2021 1660L2025 1657L2025 1656L2024 1653L2027 1651L2029 1647L2030 1642L2040 1641L2040 1596L2050 1596L2050 1574L2112 1574L2114 1572L2115 1573L2114 1574L2169 1574L2169 1579L2173 1584L2173 1585L2172 1584L2171 1585L2172 1595L2175 1608L2186 1617L2182 1622L2175 1624L2174 1627L2170 1627L2169 1635L2164 1647L2165 1656L2161 1671L2157 1673L2151 1681L2149 1691L2148 1692L2146 1691L2143 1693L2141 1705ZM2600 1701L2603 1702L2607 1706L2612 1715L2614 1715L2619 1727L2619 1731L2616 1736L2607 1740L2603 1740L2601 1738L2599 1732L2597 1718L2597 1717L2598 1719L2599 1711L2601 1707L2601 1704L2604 1705L2600 1703L2600 1701ZM1816 1380L1814 1380L1814 1379L1816 1380ZM1831 1366L1835 1366L1835 1367L1832 1372L1828 1371L1826 1369L1825 1370L1824 1368L1828 1365L1832 1363L1831 1366ZM1843 1365L1839 1363L1839 1362L1842 1362L1843 1365ZM1814 1377L1814 1378L1812 1377L1813 1375L1816 1375L1814 1377ZM1782 1317L1782 1318L1786 1320L1786 1322L1787 1321L1792 1324L1794 1326L1797 1325L1800 1327L1806 1327L1807 1325L1813 1327L1814 1330L1817 1330L1820 1332L1822 1331L1827 1332L1829 1330L1832 1331L1833 1332L1832 1333L1832 1337L1821 1346L1810 1349L1807 1352L1809 1353L1806 1355L1797 1369L1798 1375L1802 1379L1795 1385L1792 1392L1793 1393L1787 1394L1784 1396L1779 1404L1775 1403L1772 1405L1756 1405L1753 1407L1748 1408L1746 1412L1744 1413L1740 1411L1737 1406L1736 1406L1736 1405L1738 1402L1736 1403L1731 1399L1731 1398L1730 1399L1726 1399L1725 1394L1726 1392L1730 1386L1729 1386L1727 1383L1727 1380L1730 1375L1728 1374L1725 1367L1729 1367L1730 1366L1731 1363L1730 1361L1732 1358L1731 1350L1738 1342L1735 1341L1734 1337L1729 1337L1726 1339L1721 1338L1718 1339L1718 1338L1719 1336L1717 1335L1711 1337L1711 1335L1713 1333L1712 1333L1713 1331L1712 1328L1710 1328L1711 1326L1708 1323L1708 1320L1711 1318L1715 1318L1718 1317L1717 1315L1723 1312L1729 1315L1742 1314L1755 1317L1764 1316L1770 1318L1771 1317L1777 1318L1782 1317ZM1637 1504L1636 1506L1633 1508L1631 1504L1632 1504L1639 1502L1637 1504ZM1663 1498L1661 1498L1662 1497L1665 1494L1666 1495L1665 1497L1663 1498ZM1658 1506L1657 1508L1655 1507L1658 1506L1660 1500L1662 1500L1661 1504L1661 1505L1658 1506ZM1646 1506L1646 1510L1643 1511L1642 1509L1643 1506L1646 1506ZM1628 1508L1627 1507L1627 1506L1629 1507L1628 1508ZM1621 1510L1620 1512L1618 1511L1621 1510ZM1622 1503L1620 1500L1621 1499L1623 1499L1622 1503ZM2215 1817L2210 1809L2210 1772L2220 1759L2228 1757L2231 1754L2236 1751L2240 1750L2249 1751L2280 1720L2289 1705L2289 1687L2301 1684L2305 1681L2308 1679L2313 1681L2311 1686L2311 1693L2310 1695L2312 1694L2314 1696L2309 1696L2308 1705L2301 1718L2299 1720L2286 1745L2280 1755L2269 1767L2260 1775L2249 1782L2237 1791L2220 1810L2215 1817ZM2289 1687L2289 1705L2280 1720L2270 1720L2240 1710L2235 1706L2228 1697L2227 1693L2232 1684L2239 1692L2244 1695L2249 1695L2258 1691L2266 1692L2274 1688L2280 1688L2286 1686L2289 1687ZM2025 1235L2021 1243L2021 1246L2017 1246L2015 1243L2005 1243L2003 1247L1999 1249L1996 1248L1995 1250L1988 1251L1987 1255L1981 1255L1978 1255L1971 1251L1969 1246L1971 1239L1978 1238L1981 1235L1982 1232L1986 1229L1989 1229L1990 1230L1992 1230L1994 1227L1998 1231L1998 1233L2001 1234L2002 1231L2004 1230L2009 1231L2011 1230L2014 1230L2019 1231L2020 1233L2025 1235ZM1965 1274L1963 1273L1962 1275L1956 1278L1957 1283L1953 1285L1953 1288L1948 1288L1946 1286L1944 1288L1940 1288L1939 1289L1936 1288L1939 1286L1937 1284L1936 1283L1936 1281L1935 1281L1936 1278L1934 1277L1937 1273L1945 1275L1949 1272L1960 1271L1961 1268L1963 1268L1965 1274ZM1697 1715L1696 1718L1694 1719L1694 1722L1685 1731L1675 1726L1675 1722L1673 1723L1671 1721L1670 1718L1669 1718L1667 1715L1669 1715L1671 1713L1668 1714L1668 1711L1669 1711L1667 1709L1670 1709L1676 1701L1687 1700L1693 1706L1693 1709L1694 1709L1695 1713L1693 1716L1697 1715ZM1675 1725L1670 1724L1674 1723L1675 1724L1675 1725ZM2027 1306L2026 1308L2024 1309L2024 1312L2026 1317L2030 1320L2029 1321L2027 1324L2025 1325L2025 1330L2024 1332L2016 1333L2015 1332L2018 1327L2014 1326L2014 1325L2008 1319L2006 1320L2006 1322L2003 1325L2003 1324L1996 1320L1992 1317L1993 1315L1995 1315L1995 1314L1992 1310L1996 1309L1991 1304L1992 1301L1993 1297L1990 1296L1991 1296L1991 1292L1994 1292L1990 1289L1991 1288L1989 1286L1988 1283L1991 1281L1993 1281L1995 1278L2002 1279L2008 1284L2008 1288L2015 1293L2014 1295L2015 1296L2014 1297L2021 1301L2025 1299L2026 1300L2027 1301L2026 1301L2025 1303L2027 1306ZM1677 1650L1678 1654L1680 1656L1680 1660L1679 1662L1682 1666L1684 1665L1686 1669L1686 1675L1677 1676L1671 1674L1669 1674L1669 1673L1648 1672L1644 1674L1633 1675L1632 1674L1636 1673L1634 1672L1633 1673L1633 1668L1642 1667L1642 1666L1647 1665L1648 1663L1651 1664L1658 1666L1662 1665L1661 1664L1656 1664L1649 1661L1646 1661L1645 1663L1634 1663L1632 1660L1634 1658L1632 1659L1628 1652L1627 1651L1626 1652L1625 1651L1629 1649L1632 1645L1638 1632L1642 1633L1650 1631L1657 1632L1661 1636L1666 1637L1668 1642L1677 1650ZM2169 1537L2165 1535L2165 1534L2169 1537ZM2220 1630L2221 1630L2222 1632L2219 1631L2218 1629L2219 1627L2220 1630ZM2320 1606L2290 1611L2282 1615L2276 1623L2274 1626L2271 1628L2270 1628L2267 1625L2255 1624L2251 1623L2239 1624L2234 1622L2232 1624L2232 1631L2228 1634L2223 1623L2218 1618L2212 1610L2208 1598L2201 1593L2197 1592L2193 1585L2191 1582L2191 1580L2190 1576L2191 1568L2185 1556L2179 1551L2175 1549L2172 1544L2173 1542L2172 1538L2152 1508L2147 1507L2146 1507L2150 1493L2161 1494L2165 1491L2168 1487L2175 1485L2176 1482L2180 1479L2175 1474L2170 1468L2190 1462L2191 1460L2204 1463L2221 1473L2247 1494L2274 1497L2277 1502L2284 1502L2288 1509L2288 1511L2292 1514L2292 1514L2294 1517L2302 1523L2300 1523L2302 1527L2302 1529L2300 1529L2306 1541L2309 1546L2314 1546L2313 1549L2316 1550L2316 1552L2326 1564L2351 1568L2352 1567L2356 1574L2350 1596L2320 1606ZM1188 1667L1187 1667L1188 1665L1188 1667ZM1191 1660L1190 1662L1189 1661L1190 1658L1191 1658L1191 1660ZM2082 1289L2083 1290L2088 1292L2088 1291L2094 1289L2097 1291L2096 1297L2090 1298L2091 1295L2089 1296L2088 1301L2089 1301L2086 1305L2086 1313L2082 1312L2079 1309L2074 1309L2071 1307L2062 1309L2055 1314L2032 1311L2029 1311L2029 1310L2030 1308L2025 1303L2027 1301L2025 1299L2021 1301L2014 1297L2015 1296L2014 1295L2015 1293L2009 1290L2008 1287L2008 1284L2002 1279L2006 1279L2008 1277L2012 1276L2020 1259L2023 1255L2026 1255L2031 1250L2034 1252L2042 1253L2046 1252L2050 1256L2055 1253L2062 1252L2063 1248L2067 1247L2070 1249L2076 1261L2081 1267L2082 1271L2081 1281L2082 1286L2081 1287L2082 1289ZM2313 1546L2310 1546L2308 1544L2308 1537L2311 1530L2313 1529L2316 1533L2315 1536L2316 1542L2314 1545L2313 1546ZM1628 1452L1633 1453L1632 1454L1628 1453L1628 1452ZM1712 1337L1717 1335L1719 1336L1718 1338L1718 1339L1721 1338L1726 1339L1729 1337L1734 1337L1735 1341L1738 1342L1731 1350L1732 1358L1730 1361L1731 1363L1730 1366L1729 1367L1725 1367L1728 1374L1730 1375L1727 1380L1727 1383L1729 1386L1730 1386L1726 1392L1725 1394L1726 1399L1722 1401L1714 1400L1710 1401L1712 1396L1711 1383L1713 1383L1712 1382L1708 1383L1707 1380L1710 1379L1711 1376L1712 1375L1710 1376L1709 1379L1706 1380L1705 1378L1706 1371L1709 1369L1712 1361L1713 1353L1712 1340L1711 1340L1712 1337ZM1489 1371L1487 1371L1487 1369L1489 1371ZM1529 1380L1527 1380L1526 1379L1529 1379L1529 1380ZM1522 1382L1518 1380L1517 1379L1522 1382ZM1514 1382L1512 1381L1513 1381L1514 1382ZM1519 1383L1515 1383L1515 1382L1519 1383ZM1544 1391L1548 1391L1547 1392L1546 1392L1543 1392L1542 1390L1544 1391ZM2036 1197L2037 1200L2041 1207L2040 1209L2041 1213L2040 1215L2037 1215L2034 1218L2026 1228L2028 1236L2020 1233L2019 1231L2016 1230L2011 1230L2009 1231L2004 1230L2002 1231L2001 1234L1998 1233L1998 1231L1994 1227L1992 1230L1990 1230L1986 1223L1980 1220L1979 1221L1976 1219L1977 1216L1974 1217L1969 1214L1970 1217L1966 1219L1962 1214L1964 1213L1964 1211L1960 1211L1954 1208L1953 1206L1950 1205L1950 1207L1948 1207L1950 1201L1949 1198L1947 1197L1946 1192L1948 1188L1946 1183L1946 1180L1941 1175L1944 1169L1943 1160L1946 1162L1946 1159L1942 1157L1962 1151L1966 1146L1978 1142L1983 1141L1988 1144L1988 1145L1984 1143L1986 1147L1990 1150L1996 1148L2022 1150L2027 1150L2028 1149L2034 1152L2039 1174L2039 1178L2034 1181L2032 1184L2037 1188L2035 1194L2036 1197ZM1026 1713L1025 1715L1028 1720L1025 1724L1022 1723L1021 1728L1016 1719L1017 1719L1019 1716L1022 1718L1019 1715L1018 1716L1016 1715L1016 1716L1015 1713L1009 1710L1005 1710L1003 1711L1002 1713L1003 1714L995 1718L995 1719L999 1723L999 1725L992 1728L989 1721L987 1724L985 1723L983 1718L978 1718L978 1717L972 1717L971 1719L970 1716L971 1715L971 1712L973 1710L971 1709L971 1705L972 1704L974 1705L974 1704L976 1705L977 1708L978 1708L978 1709L979 1710L982 1710L981 1708L986 1712L992 1711L999 1707L1004 1704L1009 1704L1019 1707L1026 1713ZM984 1726L981 1725L982 1724L984 1726ZM2568 1418L2570 1425L2566 1429L2560 1430L2557 1432L2543 1429L2540 1430L2538 1434L2540 1435L2539 1437L2543 1439L2540 1441L2542 1444L2540 1448L2543 1450L2544 1453L2547 1453L2547 1456L2550 1456L2553 1459L2553 1460L2546 1464L2545 1471L2546 1473L2543 1475L2539 1480L2539 1483L2538 1484L2534 1486L2529 1496L2523 1500L2519 1509L2508 1511L2506 1509L2504 1508L2495 1518L2495 1522L2501 1525L2501 1532L2503 1534L2506 1534L2507 1537L2510 1545L2510 1546L2510 1548L2507 1550L2505 1548L2498 1551L2496 1550L2488 1549L2487 1553L2483 1553L2481 1555L2479 1554L2477 1555L2476 1554L2475 1553L2473 1551L2472 1544L2467 1543L2467 1539L2464 1535L2462 1535L2461 1536L2465 1537L2448 1538L2446 1539L2441 1537L2436 1538L2435 1539L2427 1539L2423 1540L2422 1539L2419 1540L2416 1540L2418 1528L2422 1527L2424 1524L2432 1523L2433 1518L2432 1517L2428 1517L2428 1505L2426 1505L2424 1503L2419 1502L2416 1499L2413 1492L2408 1487L2425 1492L2436 1491L2441 1492L2444 1491L2451 1490L2462 1487L2463 1476L2468 1471L2475 1471L2477 1470L2476 1468L2482 1464L2486 1464L2489 1466L2493 1463L2492 1457L2495 1450L2499 1449L2503 1446L2499 1439L2499 1438L2507 1439L2511 1437L2511 1434L2510 1432L2516 1424L2514 1416L2512 1413L2516 1408L2518 1408L2523 1405L2531 1403L2540 1403L2546 1401L2551 1402L2553 1402L2554 1405L2557 1404L2559 1406L2560 1409L2559 1413L2561 1416L2566 1415L2566 1416L2568 1418ZM2387 1593L2386 1594L2386 1592L2389 1589L2390 1590L2387 1593ZM2331 1631L2320 1606L2350 1596L2356 1574L2352 1567L2352 1563L2355 1556L2355 1553L2360 1552L2359 1550L2358 1550L2358 1543L2360 1542L2361 1545L2364 1542L2366 1548L2372 1554L2383 1557L2386 1557L2388 1558L2394 1567L2398 1569L2398 1572L2394 1580L2389 1584L2385 1591L2382 1591L2382 1589L2382 1590L2379 1593L2377 1599L2378 1606L2368 1609L2364 1617L2355 1619L2353 1621L2353 1624L2351 1627L2341 1627L2336 1630L2331 1631ZM2363 1534L2361 1534L2362 1530L2361 1530L2362 1528L2364 1527L2363 1534ZM2363 1539L2362 1539L2362 1538L2363 1539ZM2006 833L2001 834L2003 838L2002 843L2000 847L2002 849L2000 852L1983 847L1982 847L1982 856L1979 862L1973 859L1968 864L1966 871L1965 873L1962 875L1961 877L1964 884L1964 886L1954 901L1955 905L1950 909L1945 910L1946 918L1945 930L1936 947L1941 949L1941 956L1940 960L1932 958L1928 960L1922 969L1922 972L1920 976L1922 983L1921 984L1921 991L1923 998L1922 1010L1929 1018L1927 1024L1923 1025L1926 1036L1925 1043L1922 1047L1919 1048L1917 1054L1918 1059L1916 1067L1915 1067L1914 1063L1908 1062L1906 1058L1906 1050L1906 1054L1904 1055L1904 1060L1902 1065L1898 1066L1896 1063L1897 1066L1893 1068L1894 1069L1893 1070L1882 1082L1875 1084L1870 1084L1869 1081L1867 1083L1866 1082L1867 1079L1864 1079L1861 1077L1857 1074L1855 1070L1856 1065L1861 1068L1864 1065L1861 1066L1859 1063L1860 1059L1864 1054L1856 1059L1854 1062L1852 1062L1851 1061L1853 1053L1855 1051L1858 1052L1862 1049L1858 1050L1857 1048L1861 1044L1861 1041L1865 1037L1865 1042L1867 1037L1870 1035L1862 1038L1859 1044L1851 1053L1852 1044L1855 1044L1857 1043L1853 1041L1851 1036L1856 1032L1852 1034L1851 1033L1850 1024L1860 1023L1864 1023L1868 1022L1870 1026L1870 1023L1876 1021L1874 1021L1873 1019L1874 1016L1873 1021L1872 1022L1867 1021L1866 1019L1864 1022L1861 1022L1853 1023L1851 1021L1850 1016L1853 1015L1849 1010L1850 1006L1855 1006L1860 1009L1867 1007L1861 1007L1853 1006L1851 1004L1851 1001L1852 1000L1854 1001L1855 998L1859 995L1861 997L1866 995L1867 994L1861 995L1864 991L1870 991L1876 992L1877 992L1875 991L1875 990L1881 988L1880 988L1874 989L1872 988L1867 989L1869 984L1876 980L1881 981L1886 986L1882 979L1883 976L1886 975L1886 973L1884 973L1884 971L1886 969L1888 968L1891 969L1891 971L1892 972L1893 970L1897 969L1900 974L1902 972L1908 972L1907 969L1914 965L1912 962L1915 960L1913 959L1911 960L1909 962L1910 964L1909 965L1901 971L1899 971L1898 967L1896 967L1896 965L1906 950L1915 943L1916 941L1916 941L1913 943L1913 939L1915 937L1922 933L1923 935L1925 935L1929 929L1924 932L1921 930L1921 928L1927 915L1930 914L1928 910L1937 908L1940 905L1931 907L1931 902L1932 897L1936 893L1940 893L1937 890L1939 889L1941 885L1943 884L1954 882L1954 881L1953 881L1944 881L1950 873L1954 875L1956 879L1956 876L1957 874L1955 874L1952 872L1953 868L1949 870L1948 870L1948 867L1951 862L1954 864L1956 863L1956 862L1954 861L1953 860L1960 855L1963 865L1963 861L1964 859L1963 858L1962 853L1964 851L1966 851L1970 852L1976 850L1974 849L1966 849L1966 846L1969 843L1971 843L1974 840L1977 831L1981 830L1981 825L1983 821L1986 825L1989 825L1986 822L1986 820L1990 818L1992 813L1997 811L1997 812L1996 822L2000 811L2003 807L2003 817L2001 825L2005 819L2007 820L2005 815L2006 808L2012 809L2013 806L2014 805L2019 811L2020 810L2018 804L2014 801L2014 799L2015 798L2018 799L2022 797L2023 798L2024 796L2027 795L2029 797L2030 803L2034 806L2033 803L2034 798L2037 794L2040 791L2044 785L2043 781L2048 775L2053 781L2054 778L2057 780L2058 781L2053 789L2050 799L2050 802L2054 799L2055 796L2065 778L2067 778L2067 780L2066 786L2066 787L2066 794L2070 791L2072 784L2073 782L2075 782L2072 777L2076 773L2081 774L2084 776L2083 781L2079 786L2082 785L2083 786L2082 798L2086 783L2088 780L2091 780L2097 786L2101 785L2102 787L2102 790L2106 790L2109 794L2109 798L2103 802L2099 803L2088 801L2088 803L2096 806L2096 812L2098 814L2101 814L2102 810L2104 814L2105 812L2109 812L2109 819L2106 819L2102 816L2101 822L2094 826L2092 832L2090 834L2088 829L2093 821L2091 815L2084 811L2079 804L2077 804L2071 808L2065 808L2061 815L2058 826L2057 835L2056 837L2052 839L2051 844L2049 845L2040 840L2039 840L2037 842L2033 844L2024 842L2023 838L2016 827L2011 827L2011 833L2007 832L2006 833ZM1850 1023L1848 1023L1849 1021L1850 1023ZM1851 1039L1851 1042L1850 1041L1850 1039L1850 1036L1851 1039ZM2100 812L2098 812L2098 808L2101 810L2100 812ZM1920 922L1918 922L1918 920L1920 920L1920 922ZM1885 968L1883 967L1887 965L1888 967L1885 968ZM1881 975L1878 974L1879 973L1881 972L1881 973L1881 975ZM2034 781L2031 788L2028 790L2027 789L2024 791L2022 789L2020 786L2030 785L2032 781L2034 781L2034 781ZM2056 771L2059 773L2061 774L2061 776L2058 777L2056 777L2055 775L2053 775L2056 771ZM2036 789L2036 792L2033 796L2031 797L2031 795L2030 795L2029 794L2030 791L2032 791L2035 787L2036 789ZM2040 789L2038 790L2037 788L2038 783L2041 786L2040 789ZM1939 854L1941 855L1940 857L1938 859L1934 860L1932 862L1933 857L1934 857L1935 855L1939 854ZM1930 865L1928 866L1930 861L1931 860L1931 860L1930 865ZM1952 836L1954 840L1952 845L1949 845L1947 843L1945 844L1944 842L1945 841L1946 839L1948 840L1949 837L1950 837L1950 834L1952 836ZM1998 799L2001 802L1999 804L1998 803L1996 799L1997 798L1998 799ZM2008 803L2006 804L2004 802L2005 800L2007 799L2008 800L2008 803ZM1993 804L1993 805L1995 804L1996 805L1996 807L1993 811L1990 813L1988 818L1983 819L1981 818L1981 817L1982 816L1982 815L1984 812L1985 812L1986 811L1987 812L1987 809L1989 805L1990 805L1991 798L1992 798L1993 804ZM1925 915L1924 915L1925 913L1926 913L1928 913L1925 915ZM1924 912L1923 912L1925 908L1926 908L1926 910L1924 912ZM1912 940L1908 941L1907 940L1908 939L1911 937L1912 940ZM1975 817L1976 819L1978 818L1980 820L1981 823L1979 825L1980 829L1976 830L1975 829L1971 834L1970 832L1968 832L1970 830L1970 824L1971 823L1974 823L1974 822L1972 821L1975 819L1975 817ZM1958 846L1961 843L1962 839L1963 838L1965 840L1965 844L1962 847L1960 851L1958 850L1954 853L1953 851L1950 854L1949 853L1946 856L1943 857L1943 855L1946 851L1951 850L1954 845L1956 838L1954 836L1955 833L1959 826L1960 826L1961 827L1958 834L1959 842L1958 846ZM1710 781L1709 780L1715 775L1717 771L1720 770L1720 774L1714 778L1710 781ZM1992 661L1991 663L1989 661L1988 658L1989 657L1992 657L1993 659L1992 661ZM2069 477L2067 477L2065 474L2065 469L2066 469L2068 473L2070 475L2069 477ZM2125 397L2116 399L2115 398L2131 391L2134 390L2136 391L2136 393L2125 397ZM2016 480L2017 481L2020 481L2023 498L2024 499L2030 497L2035 502L2032 505L2031 510L2037 515L2039 516L2042 514L2049 521L2041 525L2037 535L2034 538L2031 538L2028 543L2026 543L2025 541L2024 536L2027 533L2027 530L2024 530L2021 533L2011 536L2009 535L2009 530L2012 527L2013 520L2017 513L2010 506L2008 497L2005 493L2006 489L2004 489L2002 486L2004 484L2016 480ZM2009 390L2015 390L2017 395L2023 401L2024 393L2025 381L2027 380L2030 376L2033 379L2031 393L2034 394L2037 392L2040 386L2042 386L2043 383L2046 387L2048 387L2055 391L2058 394L2069 395L2070 397L2071 401L2072 409L2060 426L2056 437L2051 441L2048 440L2039 449L2029 447L2027 442L2029 437L2019 439L2009 438L2008 435L2001 433L1999 430L1997 427L1997 426L2000 425L2005 425L2008 418L2001 417L1996 420L1989 419L1987 418L1983 412L1983 408L1986 406L1989 402L1983 401L1979 396L1981 394L1988 393L1993 397L1995 395L1994 393L1992 385L1993 384L1998 391L1998 385L1996 377L1999 376L2004 381L2009 390ZM1968 409L1970 406L1972 408L1976 411L1978 416L1980 421L1977 430L1977 438L1983 427L1984 426L1986 428L1988 436L1988 443L1987 445L1989 447L1991 451L1995 450L1998 451L1999 456L2001 455L2002 451L2006 453L2008 456L2005 460L2007 464L2013 470L2014 472L2011 476L1997 479L1991 494L1990 505L1988 507L1986 507L1984 508L1982 532L1978 533L1976 537L1972 553L1972 557L1970 564L1971 570L1969 573L1967 574L1965 573L1961 567L1955 560L1951 552L1944 545L1940 537L1940 532L1941 530L1944 529L1947 532L1949 524L1962 520L1970 519L1969 514L1969 514L1961 517L1956 516L1953 516L1948 520L1941 520L1938 516L1937 508L1938 506L1939 505L1943 509L1942 506L1950 502L1953 498L1957 498L1957 495L1959 493L1970 491L1972 489L1968 490L1965 487L1965 485L1967 479L1968 476L1965 477L1959 485L1954 486L1953 480L1954 471L1953 470L1950 478L1949 478L1947 473L1945 476L1944 485L1946 489L1941 496L1931 498L1927 490L1923 480L1919 476L1917 471L1919 468L1914 462L1915 460L1923 464L1924 461L1921 460L1920 458L1919 451L1921 445L1920 444L1916 444L1915 451L1913 453L1912 452L1907 431L1908 424L1907 418L1909 416L1912 420L1913 416L1917 414L1923 420L1923 415L1926 417L1928 417L1931 414L1937 412L1939 415L1939 418L1938 420L1930 422L1926 428L1932 427L1933 428L1934 433L1937 436L1940 441L1941 439L1940 428L1946 416L1948 417L1951 423L1958 450L1963 460L1959 431L1958 421L1961 411L1961 404L1962 401L1964 401L1965 403L1968 409ZM1913 479L1913 483L1914 482L1918 488L1921 498L1920 498L1916 490L1914 488L1912 488L1906 472L1906 464L1910 467L1912 473L1911 475L1913 479ZM1987 387L1985 390L1982 387L1982 385L1983 383L1985 384L1987 387ZM2090 464L2096 463L2097 464L2093 467L2085 465L2080 468L2079 467L2081 464L2084 463L2084 461L2088 461L2090 464ZM1936 1662L1941 1668L1942 1675L1945 1676L1946 1678L1946 1684L1940 1687L1937 1691L1933 1699L1932 1704L1929 1705L1927 1712L1924 1714L1920 1724L1918 1727L1919 1729L1916 1731L1915 1734L1912 1735L1910 1732L1906 1729L1904 1731L1902 1731L1901 1730L1898 1732L1897 1735L1891 1740L1886 1752L1882 1751L1883 1754L1876 1755L1875 1753L1873 1754L1871 1753L1872 1755L1869 1756L1868 1753L1869 1756L1866 1757L1866 1755L1866 1757L1863 1757L1863 1756L1862 1757L1861 1757L1856 1753L1854 1749L1855 1748L1854 1748L1854 1747L1855 1745L1854 1746L1852 1745L1855 1744L1853 1743L1851 1743L1849 1740L1844 1736L1835 1736L1837 1734L1834 1735L1833 1736L1827 1736L1828 1709L1830 1709L1833 1702L1836 1699L1836 1696L1838 1695L1837 1689L1835 1684L1837 1682L1836 1674L1840 1670L1841 1664L1846 1662L1852 1661L1855 1660L1863 1662L1869 1669L1878 1665L1887 1670L1896 1671L1900 1667L1905 1665L1914 1665L1921 1668L1925 1668L1929 1664L1936 1662ZM1936 1662L1929 1664L1925 1668L1921 1668L1914 1665L1905 1665L1900 1667L1896 1671L1887 1670L1878 1665L1869 1669L1863 1662L1855 1660L1852 1661L1847 1661L1841 1664L1840 1670L1836 1674L1836 1682L1828 1675L1824 1677L1824 1680L1821 1676L1822 1674L1821 1672L1816 1673L1810 1669L1810 1665L1812 1665L1810 1664L1806 1662L1804 1658L1804 1656L1802 1653L1802 1649L1809 1648L1813 1645L1830 1645L1831 1644L1835 1645L1835 1643L1838 1641L1841 1634L1842 1627L1842 1605L1858 1601L1875 1586L1920 1558L1935 1562L1942 1568L1950 1564L1952 1580L1956 1586L1956 1588L1960 1592L1957 1597L1955 1628L1944 1640L1934 1655L1936 1662ZM968 1648L967 1650L967 1649L966 1650L967 1651L968 1655L966 1659L964 1666L965 1675L964 1674L964 1672L962 1674L963 1679L962 1679L962 1681L963 1681L963 1683L961 1686L963 1691L962 1692L958 1692L957 1690L953 1689L951 1690L944 1687L943 1689L940 1686L923 1669L924 1668L926 1670L930 1669L931 1667L933 1666L932 1661L937 1661L940 1658L943 1660L948 1655L948 1653L951 1650L955 1652L965 1648L968 1648ZM1860 1209L1857 1209L1856 1208L1858 1203L1855 1201L1852 1201L1850 1198L1848 1199L1848 1197L1846 1198L1845 1198L1844 1200L1836 1198L1835 1197L1837 1196L1841 1198L1843 1198L1840 1196L1842 1195L1839 1192L1845 1184L1848 1174L1851 1173L1855 1168L1861 1166L1868 1165L1870 1167L1872 1168L1870 1178L1867 1179L1867 1182L1870 1183L1870 1186L1867 1188L1868 1190L1865 1192L1862 1191L1859 1192L1862 1198L1861 1202L1861 1203L1859 1205L1860 1207L1860 1209ZM1842 1199L1839 1202L1836 1201L1835 1201L1833 1199L1834 1199L1842 1199ZM1853 1166L1852 1166L1854 1166L1856 1165L1853 1166ZM1849 1172L1848 1173L1847 1172L1849 1170L1849 1172ZM1839 1193L1841 1195L1838 1194L1837 1194L1839 1193ZM1867 1163L1866 1163L1868 1162L1867 1163ZM1118 1678L1117 1679L1117 1677L1118 1678ZM1112 1679L1110 1678L1109 1675L1112 1679ZM2681 1510L2680 1518L2682 1522L2681 1526L2673 1527L2670 1524L2667 1526L2660 1523L2658 1524L2656 1521L2652 1522L2647 1519L2646 1516L2641 1514L2638 1515L2634 1514L2633 1515L2627 1514L2627 1512L2624 1512L2620 1509L2619 1510L2606 1501L2604 1501L2602 1500L2601 1498L2604 1488L2609 1483L2612 1485L2614 1481L2616 1481L2620 1481L2622 1485L2629 1489L2632 1490L2636 1495L2639 1494L2641 1494L2642 1498L2648 1502L2652 1501L2651 1505L2657 1505L2660 1509L2661 1507L2664 1509L2666 1507L2671 1510L2681 1510ZM1778 1425L1782 1429L1783 1446L1786 1453L1789 1456L1788 1458L1788 1461L1771 1461L1770 1464L1762 1466L1762 1471L1764 1473L1763 1474L1760 1475L1750 1480L1746 1486L1735 1487L1734 1490L1728 1490L1713 1500L1712 1518L1706 1518L1702 1521L1697 1521L1692 1519L1686 1521L1687 1524L1683 1529L1680 1530L1679 1531L1676 1544L1669 1548L1667 1553L1661 1556L1658 1571L1654 1576L1653 1579L1652 1580L1640 1580L1630 1581L1631 1575L1636 1568L1638 1562L1642 1555L1640 1556L1641 1554L1651 1545L1652 1537L1655 1529L1664 1522L1668 1512L1671 1509L1684 1505L1695 1496L1698 1492L1703 1484L1703 1480L1701 1477L1702 1469L1707 1461L1708 1455L1715 1447L1731 1438L1736 1429L1741 1416L1747 1415L1747 1417L1747 1418L1754 1423L1757 1424L1763 1423L1766 1423L1770 1421L1772 1424L1778 1425ZM1713 1512L1713 1531L1680 1531L1680 1558L1674 1561L1668 1566L1670 1582L1630 1582L1630 1587L1630 1581L1640 1580L1652 1580L1653 1579L1654 1575L1658 1571L1661 1556L1667 1553L1669 1548L1676 1544L1679 1531L1683 1529L1687 1524L1686 1521L1692 1519L1697 1521L1702 1521L1706 1518L1712 1518L1712 1512L1713 1512ZM1992 1316L1996 1320L2003 1325L2001 1326L2001 1329L1998 1330L1997 1328L1993 1334L1993 1337L1992 1337L1986 1330L1985 1331L1984 1329L1985 1328L1985 1323L1986 1322L1987 1320L1989 1318L1990 1319L1990 1316L1992 1316ZM2678 1234L2681 1232L2682 1229L2688 1229L2689 1228L2691 1229L2692 1227L2694 1227L2697 1225L2696 1222L2700 1221L2701 1219L2707 1217L2710 1214L2714 1214L2718 1210L2722 1210L2724 1207L2726 1210L2729 1209L2731 1211L2743 1212L2744 1217L2746 1221L2749 1220L2751 1222L2755 1222L2758 1221L2759 1222L2761 1221L2763 1222L2770 1223L2772 1225L2774 1225L2776 1222L2780 1221L2783 1216L2783 1213L2780 1211L2778 1204L2780 1198L2782 1197L2784 1194L2786 1192L2789 1187L2799 1193L2805 1194L2814 1198L2821 1200L2823 1212L2833 1218L2841 1219L2845 1216L2854 1214L2862 1216L2867 1216L2872 1221L2879 1222L2880 1226L2886 1231L2892 1231L2907 1234L2913 1231L2928 1228L2931 1227L2932 1224L2934 1222L2943 1217L2947 1217L2954 1223L2957 1223L2961 1221L2964 1221L2967 1224L2958 1243L2958 1248L2955 1249L2956 1253L2959 1256L2962 1254L2965 1254L2969 1254L2974 1257L2978 1252L2985 1252L2988 1255L2991 1257L2997 1264L2999 1268L2999 1271L2997 1272L2993 1272L2988 1270L2987 1271L2981 1271L2977 1273L2974 1272L2973 1276L2969 1275L2966 1277L2963 1281L2962 1284L2957 1289L2946 1289L2941 1295L2936 1299L2927 1297L2924 1294L2919 1294L2916 1297L2914 1304L2918 1310L2919 1313L2915 1316L2910 1318L2904 1326L2893 1330L2882 1330L2868 1332L2850 1342L2845 1341L2845 1338L2837 1340L2831 1336L2822 1334L2815 1329L2800 1327L2795 1329L2772 1326L2764 1327L2763 1324L2759 1319L2755 1310L2753 1308L2753 1305L2750 1305L2747 1304L2735 1296L2716 1294L2709 1292L2707 1288L2707 1285L2710 1280L2709 1277L2710 1273L2709 1267L2707 1266L2705 1262L2703 1257L2701 1255L2700 1253L2698 1254L2695 1251L2690 1251L2686 1248L2685 1246L2680 1243L2681 1241L2677 1238L2679 1236L2678 1234ZM2066 1248L2068 1246L2072 1246L2075 1244L2083 1248L2085 1250L2085 1249L2088 1250L2089 1252L2091 1252L2092 1255L2091 1259L2095 1262L2096 1267L2099 1269L2099 1273L2101 1275L2098 1276L2097 1274L2096 1275L2093 1274L2092 1275L2091 1273L2090 1274L2089 1280L2085 1286L2085 1288L2082 1289L2081 1287L2082 1286L2081 1281L2082 1271L2081 1267L2076 1261L2070 1249L2066 1248ZM629 1456L653 1453L652 1456L690 1470L718 1470L718 1465L736 1465L739 1468L751 1479L754 1487L756 1490L767 1497L771 1494L773 1489L777 1487L786 1488L792 1495L797 1504L805 1513L805 1519L809 1526L826 1532L829 1531L825 1542L823 1555L822 1569L822 1573L827 1579L826 1582L826 1579L822 1574L824 1579L829 1589L835 1597L837 1603L842 1608L841 1608L844 1610L843 1609L848 1610L852 1612L855 1615L858 1615L864 1612L871 1612L876 1610L880 1609L881 1611L885 1612L887 1610L887 1607L886 1608L893 1603L893 1599L895 1596L895 1590L896 1585L902 1582L915 1579L920 1579L927 1580L928 1579L926 1579L930 1579L932 1581L932 1584L931 1587L926 1593L925 1598L923 1600L924 1601L926 1600L923 1603L923 1604L925 1603L921 1614L920 1612L919 1608L917 1612L915 1612L912 1617L909 1617L908 1619L890 1619L890 1625L886 1625L896 1634L896 1637L883 1637L878 1645L879 1647L878 1653L861 1637L856 1635L856 1636L860 1638L853 1636L854 1634L852 1635L851 1634L850 1635L852 1636L849 1636L845 1638L835 1641L828 1639L822 1638L815 1635L812 1632L803 1630L792 1625L784 1621L781 1617L773 1616L766 1614L761 1608L751 1603L745 1596L743 1592L747 1590L747 1588L745 1587L748 1584L748 1580L746 1578L744 1575L744 1571L742 1568L731 1554L722 1547L725 1549L725 1547L720 1546L717 1541L720 1541L713 1537L712 1536L710 1536L709 1536L711 1534L709 1535L707 1535L706 1530L708 1527L709 1528L707 1525L705 1523L702 1523L701 1519L695 1516L694 1512L695 1510L689 1509L685 1504L683 1503L678 1497L678 1494L676 1493L673 1485L669 1476L670 1472L664 1470L662 1467L661 1466L659 1468L651 1463L652 1466L651 1472L654 1479L654 1483L656 1487L662 1493L665 1498L666 1497L668 1499L669 1502L671 1503L673 1510L677 1514L678 1517L680 1519L681 1523L683 1524L682 1521L684 1523L687 1533L690 1536L693 1543L693 1549L696 1552L697 1549L706 1558L705 1562L700 1565L696 1557L683 1547L682 1547L679 1543L679 1535L676 1528L670 1524L668 1520L667 1522L664 1523L662 1520L656 1517L655 1515L650 1511L650 1510L654 1511L657 1510L657 1511L659 1512L658 1509L657 1509L660 1503L651 1493L643 1488L642 1486L642 1482L640 1480L639 1476L637 1474L637 1471L633 1467L633 1465L634 1464L632 1462L629 1456ZM931 1593L930 1591L932 1590L931 1593ZM735 1579L734 1579L734 1578L735 1579ZM694 1542L695 1543L693 1541L694 1542ZM668 1496L664 1492L664 1490L665 1490L666 1493L668 1493L668 1496ZM648 1507L646 1507L647 1504L648 1507ZM678 1497L677 1499L675 1498L675 1495L677 1494L678 1497ZM618 1497L616 1495L617 1495L618 1497ZM883 1610L882 1610L884 1609L883 1610ZM689 1530L688 1532L688 1530L689 1530ZM679 1547L677 1544L679 1539L678 1543L679 1547ZM1636 1599L1635 1600L1636 1598L1637 1597L1636 1599ZM1677 1650L1668 1642L1666 1637L1661 1636L1659 1634L1655 1631L1650 1631L1642 1633L1638 1632L1635 1640L1635 1632L1640 1618L1638 1606L1635 1603L1637 1601L1636 1601L1638 1593L1636 1589L1635 1588L1634 1589L1631 1584L1630 1585L1630 1587L1629 1586L1630 1582L1670 1582L1668 1566L1674 1561L1680 1558L1680 1546L1680 1531L1713 1531L1713 1516L1752 1542L1734 1542L1744 1632L1746 1635L1745 1643L1708 1643L1707 1643L1706 1641L1706 1644L1701 1644L1693 1644L1691 1647L1685 1642L1682 1644L1681 1649L1679 1651L1677 1650ZM1946 1415L1944 1416L1944 1414L1946 1415ZM1943 1413L1942 1413L1943 1413L1943 1413ZM1686 1675L1686 1669L1684 1665L1682 1666L1679 1662L1680 1660L1680 1656L1678 1654L1677 1650L1679 1651L1681 1649L1682 1644L1685 1642L1691 1647L1693 1644L1701 1644L1706 1644L1706 1641L1707 1643L1708 1643L1745 1643L1746 1635L1744 1632L1734 1542L1752 1542L1811 1584L1812 1587L1816 1590L1818 1592L1822 1593L1824 1595L1831 1597L1833 1602L1831 1605L1833 1606L1842 1605L1842 1627L1841 1634L1838 1641L1835 1643L1835 1645L1831 1644L1830 1645L1813 1645L1810 1648L1807 1649L1802 1649L1798 1648L1792 1648L1790 1650L1780 1654L1779 1657L1774 1656L1771 1659L1770 1662L1768 1662L1767 1666L1765 1667L1759 1665L1757 1668L1758 1671L1755 1672L1756 1676L1753 1678L1747 1681L1747 1685L1745 1689L1745 1695L1742 1696L1740 1698L1738 1697L1737 1692L1736 1693L1736 1694L1733 1693L1733 1696L1731 1696L1730 1698L1726 1697L1725 1695L1723 1695L1720 1698L1720 1696L1717 1695L1717 1689L1713 1689L1716 1686L1712 1682L1712 1680L1709 1675L1706 1674L1706 1677L1703 1679L1697 1677L1693 1680L1691 1677L1687 1679L1685 1677L1686 1675ZM2798 1735L2799 1737L2797 1737L2796 1736L2798 1735ZM2016 1333L2023 1332L2028 1336L2030 1340L2029 1345L2028 1346L2027 1347L2020 1348L2016 1351L2007 1351L2005 1346L2005 1343L2006 1338L2007 1338L2008 1335L2011 1334L2013 1335L2014 1333L2016 1333ZM1861 1219L1861 1221L1865 1224L1865 1225L1863 1229L1859 1229L1858 1228L1859 1226L1857 1222L1860 1218L1861 1219ZM2028 1150L2027 1146L2028 1141L2026 1138L2021 1138L2014 1134L2012 1134L2010 1120L2017 1115L2021 1114L2029 1114L2030 1115L2032 1114L2041 1116L2045 1116L2048 1114L2051 1117L2057 1119L2063 1125L2066 1127L2065 1133L2068 1134L2066 1136L2063 1136L2062 1139L2059 1140L2055 1150L2057 1151L2057 1154L2055 1153L2055 1151L2050 1154L2049 1153L2048 1156L2043 1158L2042 1157L2036 1157L2034 1152L2029 1149L2028 1150ZM1896 1265L1895 1265L1895 1263L1896 1265ZM1895 1483L1899 1481L1902 1476L1901 1468L1903 1466L1915 1457L1915 1448L1923 1452L1928 1452L1933 1451L1942 1454L1945 1456L1952 1457L1954 1460L1955 1466L1957 1469L1961 1471L1968 1471L1978 1475L1987 1480L1991 1482L1997 1480L2001 1474L2001 1471L1999 1464L2001 1459L2006 1455L2017 1451L2022 1451L2031 1455L2031 1458L2033 1459L2038 1460L2041 1462L2049 1462L2050 1463L2052 1466L2049 1470L2050 1476L2047 1483L2048 1487L2050 1495L2050 1596L2040 1596L2040 1601L1960 1559L1942 1568L1935 1562L1920 1558L1915 1549L1907 1547L1903 1547L1901 1544L1900 1538L1894 1529L1895 1527L1899 1524L1899 1521L1897 1516L1899 1511L1898 1495L1896 1489L1893 1484L1895 1483ZM1685 1731L1694 1722L1694 1719L1696 1718L1697 1715L1699 1714L1699 1715L1702 1714L1705 1716L1706 1723L1705 1726L1709 1728L1711 1727L1713 1724L1714 1723L1716 1725L1717 1729L1717 1732L1714 1735L1721 1738L1722 1740L1725 1741L1726 1747L1724 1752L1725 1756L1717 1754L1709 1749L1697 1739L1693 1737L1692 1735L1685 1731ZM2160 1430L2164 1430L2163 1432L2165 1433L2166 1435L2163 1439L2164 1440L2161 1440L2160 1443L2160 1443L2155 1447L2155 1449L2151 1449L2156 1435L2160 1430ZM2066 1127L2063 1125L2057 1119L2051 1117L2048 1114L2045 1116L2041 1116L2032 1114L2030 1115L2029 1114L2021 1114L2017 1115L2010 1120L2011 1106L2014 1103L2015 1097L2017 1092L2026 1089L2026 1092L2031 1097L2033 1101L2036 1103L2039 1103L2044 1098L2043 1087L2051 1083L2060 1087L2065 1093L2070 1092L2075 1093L2078 1097L2076 1106L2078 1106L2081 1111L2081 1118L2079 1120L2076 1125L2071 1124L2066 1127ZM2510 1360L2513 1359L2517 1361L2521 1357L2524 1358L2524 1355L2526 1356L2531 1352L2527 1351L2524 1349L2522 1349L2522 1347L2519 1347L2517 1343L2516 1345L2514 1345L2514 1348L2508 1346L2507 1344L2505 1344L2502 1343L2509 1336L2512 1334L2509 1332L2513 1326L2518 1325L2523 1326L2535 1331L2534 1328L2536 1323L2542 1320L2554 1325L2556 1325L2558 1324L2570 1323L2591 1326L2595 1330L2599 1331L2602 1334L2602 1336L2598 1336L2598 1338L2587 1342L2584 1345L2581 1349L2576 1350L2569 1349L2563 1358L2563 1357L2557 1359L2555 1355L2552 1357L2548 1357L2548 1359L2540 1362L2538 1365L2539 1368L2538 1370L2531 1371L2526 1371L2522 1373L2520 1371L2518 1372L2517 1370L2515 1370L2515 1368L2508 1371L2505 1368L2493 1369L2493 1364L2495 1364L2495 1362L2500 1360L2505 1362L2505 1364L2510 1360ZM2512 1364L2512 1362L2510 1361L2510 1362L2510 1364L2512 1364ZM2507 1365L2505 1364L2506 1366L2507 1365ZM2283 1490L2281 1489L2281 1486L2282 1486L2283 1488L2283 1490ZM2284 1502L2277 1502L2274 1497L2265 1496L2271 1485L2277 1484L2280 1485L2281 1490L2280 1490L2277 1492L2281 1493L2284 1502ZM2003 1325L2006 1322L2006 1320L2008 1319L2014 1325L2014 1326L2018 1327L2015 1333L2013 1335L2011 1334L2008 1335L2007 1338L2006 1338L2005 1333L2001 1329L2001 1326L2003 1325ZM2139 1810L2139 1798L2145 1790L2148 1788L2150 1782L2149 1774L2144 1768L2144 1763L2142 1762L2140 1758L2153 1745L2153 1746L2157 1746L2158 1752L2160 1755L2169 1756L2181 1763L2195 1765L2198 1761L2208 1757L2211 1760L2219 1760L2210 1772L2210 1809L2215 1817L2213 1819L2209 1820L2209 1823L2206 1825L2202 1827L2201 1833L2199 1836L2194 1846L2192 1847L2178 1837L2176 1835L2176 1830L2139 1810ZM2302 1297L2301 1297L2300 1296L2301 1294L2300 1296L2302 1297ZM2327 1289L2326 1288L2326 1288L2327 1289ZM2509 1333L2506 1336L2504 1335L2501 1339L2492 1344L2486 1351L2486 1355L2484 1355L2480 1352L2481 1349L2479 1347L2467 1347L2465 1336L2460 1336L2461 1323L2458 1325L2455 1319L2449 1313L2444 1315L2432 1314L2420 1316L2412 1307L2410 1304L2386 1287L2360 1295L2360 1345L2354 1346L2349 1337L2341 1332L2331 1334L2325 1339L2326 1326L2319 1325L2316 1321L2313 1320L2313 1316L2308 1306L2303 1304L2303 1303L2304 1300L2309 1300L2312 1302L2315 1302L2313 1300L2310 1296L2314 1290L2324 1289L2332 1290L2328 1287L2331 1278L2331 1274L2332 1271L2331 1268L2329 1267L2325 1266L2321 1269L2312 1265L2304 1268L2299 1272L2293 1273L2294 1275L2293 1274L2292 1276L2286 1272L2286 1270L2289 1271L2290 1270L2282 1256L2275 1254L2273 1255L2271 1252L2271 1248L2267 1245L2266 1243L2267 1239L2270 1234L2268 1231L2269 1226L2273 1220L2273 1217L2276 1214L2283 1223L2288 1222L2288 1221L2286 1211L2288 1212L2293 1208L2295 1204L2302 1201L2308 1194L2312 1195L2313 1198L2316 1197L2322 1194L2326 1198L2333 1198L2341 1205L2346 1213L2347 1211L2345 1206L2346 1205L2357 1212L2361 1210L2361 1208L2365 1205L2366 1206L2370 1204L2374 1207L2377 1206L2378 1204L2384 1204L2389 1210L2395 1211L2395 1213L2398 1212L2401 1208L2404 1210L2409 1210L2414 1207L2416 1200L2414 1198L2405 1195L2404 1193L2400 1190L2409 1185L2410 1183L2408 1180L2408 1177L2410 1173L2420 1174L2421 1173L2420 1171L2417 1169L2412 1168L2412 1165L2415 1164L2415 1163L2412 1163L2410 1162L2411 1157L2413 1155L2419 1157L2445 1149L2449 1149L2451 1150L2455 1145L2459 1144L2462 1144L2482 1139L2482 1136L2485 1135L2490 1132L2495 1132L2502 1136L2507 1133L2512 1146L2511 1152L2513 1153L2520 1152L2522 1150L2524 1157L2526 1156L2526 1154L2529 1154L2532 1157L2537 1155L2537 1157L2533 1161L2534 1165L2539 1162L2542 1163L2544 1165L2545 1162L2548 1159L2552 1158L2554 1154L2568 1148L2567 1153L2564 1153L2565 1155L2579 1168L2595 1197L2600 1209L2604 1206L2604 1202L2607 1201L2611 1202L2611 1206L2614 1206L2615 1209L2625 1210L2628 1207L2634 1205L2639 1209L2643 1217L2650 1220L2650 1223L2652 1227L2662 1229L2666 1225L2667 1225L2666 1228L2670 1232L2672 1233L2673 1235L2668 1236L2667 1241L2666 1243L2658 1246L2655 1253L2657 1262L2655 1265L2652 1266L2648 1269L2647 1267L2640 1267L2631 1263L2623 1287L2623 1288L2626 1289L2625 1293L2623 1292L2619 1292L2617 1290L2601 1295L2599 1297L2605 1299L2604 1301L2604 1308L2608 1321L2604 1322L2605 1325L2602 1326L2602 1334L2599 1331L2594 1330L2591 1326L2570 1323L2558 1324L2556 1325L2554 1325L2542 1320L2536 1323L2534 1328L2535 1331L2523 1326L2518 1325L2513 1326L2509 1332L2509 1333ZM2158 1453L2164 1457L2168 1458L2188 1446L2190 1458L2192 1458L2193 1459L2190 1462L2170 1468L2180 1479L2176 1482L2175 1485L2168 1487L2165 1491L2161 1494L2150 1493L2151 1480L2154 1472L2156 1454L2158 1453ZM1027 1612L1036 1615L1038 1618L1035 1618L1031 1617L1031 1619L1028 1619L1028 1620L1026 1619L1022 1618L1020 1615L1017 1614L1018 1612L1021 1611L1027 1612ZM1870 1282L1871 1282L1875 1281L1878 1282L1881 1278L1881 1277L1884 1274L1885 1277L1888 1280L1888 1281L1890 1283L1893 1274L1894 1274L1895 1276L1899 1276L1901 1277L1901 1272L1904 1273L1905 1268L1910 1269L1912 1267L1918 1266L1922 1265L1922 1267L1924 1271L1937 1273L1934 1277L1936 1278L1935 1281L1936 1281L1936 1283L1939 1286L1937 1287L1938 1286L1936 1284L1935 1285L1932 1284L1930 1286L1923 1289L1922 1292L1925 1295L1924 1298L1923 1297L1922 1299L1924 1306L1927 1309L1936 1315L1940 1327L1945 1333L1952 1337L1962 1338L1962 1340L1959 1341L1959 1343L1980 1354L1983 1358L1985 1362L1983 1365L1981 1364L1979 1359L1975 1359L1972 1356L1969 1357L1965 1366L1971 1371L1972 1376L1966 1378L1965 1383L1963 1385L1961 1389L1957 1389L1956 1386L1958 1385L1959 1380L1962 1379L1962 1377L1957 1363L1949 1360L1949 1357L1948 1354L1943 1355L1945 1353L1940 1352L1937 1347L1930 1346L1926 1343L1916 1332L1913 1331L1911 1331L1912 1329L1907 1324L1905 1323L1905 1320L1902 1311L1900 1309L1893 1305L1888 1303L1886 1304L1880 1311L1875 1312L1876 1307L1873 1307L1869 1304L1868 1302L1870 1299L1870 1297L1867 1296L1866 1294L1871 1292L1871 1290L1868 1284L1870 1282ZM1904 1325L1904 1327L1901 1326L1901 1325L1904 1325ZM1956 1386L1951 1395L1953 1401L1951 1405L1946 1404L1941 1400L1938 1400L1932 1395L1928 1394L1925 1393L1924 1391L1927 1386L1929 1388L1932 1386L1934 1386L1938 1389L1945 1388L1948 1387L1951 1387L1955 1385L1956 1385L1956 1386ZM1896 1351L1898 1356L1896 1359L1897 1363L1896 1374L1891 1373L1890 1376L1886 1377L1884 1373L1884 1370L1885 1365L1884 1364L1885 1359L1882 1354L1882 1351L1886 1352L1892 1346L1896 1350L1896 1351L1896 1351ZM1885 1375L1884 1376L1884 1375L1885 1375ZM1883 1349L1882 1350L1883 1348L1883 1348L1883 1349ZM2159 1445L2159 1451L2158 1453L2156 1454L2156 1457L2152 1456L2150 1460L2150 1464L2152 1465L2150 1467L2149 1469L2154 1468L2154 1470L2154 1472L2149 1491L2142 1471L2145 1468L2151 1449L2154 1449L2159 1445ZM2145 1467L2145 1468L2142 1471L2142 1470L2145 1467ZM2156 1457L2156 1465L2155 1468L2149 1469L2150 1467L2152 1465L2151 1464L2150 1464L2151 1456L2152 1456L2156 1457ZM1701 1157L1697 1156L1698 1156L1700 1156L1701 1157ZM1728 1137L1726 1138L1724 1143L1721 1144L1722 1146L1719 1148L1721 1152L1724 1153L1727 1154L1730 1149L1734 1153L1733 1155L1738 1155L1737 1157L1739 1163L1740 1174L1738 1180L1735 1184L1737 1185L1731 1187L1730 1185L1730 1186L1725 1188L1719 1192L1716 1191L1716 1193L1712 1196L1703 1198L1702 1197L1705 1194L1699 1196L1704 1191L1699 1193L1697 1192L1696 1191L1701 1187L1696 1186L1698 1185L1702 1185L1701 1183L1704 1180L1712 1178L1710 1177L1708 1179L1704 1178L1701 1180L1705 1176L1707 1171L1711 1169L1705 1169L1704 1167L1701 1167L1702 1166L1699 1166L1699 1164L1703 1163L1701 1162L1701 1161L1704 1159L1704 1158L1701 1158L1701 1154L1701 1155L1700 1153L1699 1153L1699 1151L1704 1151L1707 1151L1709 1152L1710 1151L1715 1152L1714 1150L1718 1147L1719 1145L1715 1145L1712 1144L1716 1141L1717 1136L1723 1135L1722 1134L1723 1134L1724 1137L1723 1139L1725 1138L1725 1134L1727 1133L1727 1132L1730 1135L1728 1137ZM2224 1400L2228 1397L2237 1398L2241 1397L2243 1402L2247 1399L2254 1413L2258 1416L2263 1416L2260 1419L2261 1424L2257 1428L2256 1431L2255 1431L2254 1433L2255 1435L2254 1438L2260 1445L2261 1447L2261 1451L2264 1451L2271 1456L2273 1457L2275 1460L2278 1464L2277 1469L2277 1474L2280 1474L2280 1480L2283 1482L2285 1486L2281 1485L2280 1485L2277 1484L2272 1485L2267 1494L2264 1496L2247 1494L2221 1473L2204 1463L2191 1460L2193 1459L2192 1458L2190 1458L2188 1446L2210 1433L2212 1429L2212 1422L2214 1418L2212 1413L2213 1409L2214 1407L2218 1406L2224 1400ZM2362 1520L2360 1523L2354 1524L2353 1523L2358 1522L2358 1520L2362 1519L2363 1520L2362 1520ZM2339 1397L2342 1397L2347 1395L2349 1391L2354 1388L2363 1388L2364 1385L2372 1386L2374 1389L2380 1391L2383 1393L2388 1393L2393 1395L2395 1398L2399 1401L2403 1406L2411 1406L2413 1420L2411 1423L2411 1428L2407 1432L2409 1434L2406 1434L2405 1437L2405 1442L2409 1444L2406 1449L2408 1459L2408 1468L2417 1469L2418 1475L2408 1487L2413 1492L2416 1499L2419 1502L2424 1503L2426 1505L2428 1505L2428 1516L2433 1517L2433 1521L2432 1523L2424 1524L2422 1527L2418 1528L2416 1539L2414 1541L2407 1539L2405 1537L2404 1538L2395 1536L2390 1537L2388 1536L2373 1533L2370 1522L2367 1518L2364 1517L2361 1518L2348 1525L2342 1523L2337 1522L2327 1516L2325 1512L2320 1510L2315 1509L2313 1507L2311 1500L2308 1498L2309 1496L2307 1495L2307 1492L2302 1486L2301 1483L2296 1485L2290 1481L2292 1480L2290 1479L2289 1485L2285 1486L2284 1485L2283 1482L2280 1480L2280 1474L2277 1474L2277 1469L2278 1464L2274 1457L2271 1456L2264 1451L2261 1451L2261 1447L2260 1445L2254 1438L2255 1435L2254 1433L2255 1431L2256 1431L2257 1428L2261 1424L2260 1419L2263 1416L2258 1416L2254 1413L2252 1409L2251 1408L2248 1400L2248 1398L2246 1396L2246 1392L2242 1390L2245 1384L2243 1384L2243 1378L2240 1371L2244 1370L2246 1366L2255 1376L2262 1378L2266 1377L2275 1369L2280 1367L2283 1371L2281 1373L2283 1376L2280 1378L2286 1383L2289 1383L2291 1393L2294 1395L2301 1396L2305 1401L2311 1404L2322 1406L2338 1402L2339 1402L2337 1403L2340 1404L2339 1397ZM2765 1748L2775 1748L2782 1756L2783 1759L2797 1768L2805 1778L2809 1781L2808 1778L2810 1777L2815 1783L2818 1784L2821 1786L2824 1792L2829 1793L2831 1795L2830 1796L2825 1798L2833 1795L2835 1795L2838 1800L2834 1802L2835 1805L2834 1806L2837 1809L2844 1811L2845 1818L2848 1821L2847 1826L2850 1824L2854 1824L2859 1829L2861 1832L2858 1836L2859 1838L2858 1842L2859 1850L2857 1858L2853 1856L2851 1858L2846 1855L2847 1859L2846 1859L2838 1851L2825 1842L2809 1823L2809 1819L2803 1808L2797 1800L2792 1796L2786 1781L2777 1776L2776 1772L2770 1764L2764 1762L2755 1752L2752 1747L2753 1744L2757 1744L2761 1747L2765 1748ZM2482 1554L2487 1553L2488 1549L2496 1550L2498 1551L2505 1548L2507 1550L2510 1548L2510 1546L2510 1545L2507 1537L2506 1534L2503 1534L2501 1532L2501 1525L2495 1522L2495 1518L2504 1508L2506 1509L2508 1511L2519 1509L2523 1500L2529 1496L2534 1486L2538 1484L2539 1483L2539 1480L2543 1475L2546 1473L2545 1471L2546 1464L2553 1459L2552 1458L2547 1456L2547 1453L2544 1453L2543 1450L2540 1448L2542 1444L2540 1441L2543 1439L2539 1437L2540 1435L2538 1434L2540 1430L2543 1429L2557 1432L2560 1430L2566 1429L2570 1425L2578 1420L2580 1420L2580 1423L2583 1431L2587 1432L2590 1434L2587 1438L2588 1444L2591 1448L2592 1456L2589 1458L2587 1455L2584 1456L2585 1459L2587 1462L2587 1470L2591 1469L2596 1474L2598 1474L2601 1476L2602 1479L2610 1483L2610 1483L2608 1484L2604 1488L2601 1498L2604 1501L2606 1501L2612 1504L2619 1510L2620 1509L2624 1512L2627 1512L2627 1514L2633 1515L2634 1514L2638 1515L2641 1514L2646 1516L2647 1519L2652 1522L2656 1521L2658 1524L2660 1523L2667 1526L2670 1524L2673 1527L2680 1526L2682 1523L2680 1518L2681 1509L2686 1507L2688 1508L2687 1514L2689 1516L2687 1517L2689 1520L2691 1521L2693 1521L2698 1523L2703 1521L2707 1522L2720 1521L2721 1516L2720 1514L2717 1514L2716 1513L2716 1511L2720 1511L2725 1510L2727 1506L2731 1504L2733 1501L2738 1500L2746 1493L2748 1495L2754 1496L2755 1494L2760 1492L2762 1494L2764 1494L2761 1496L2761 1498L2764 1496L2766 1499L2763 1503L2766 1503L2771 1504L2773 1506L2773 1508L2769 1513L2771 1518L2767 1516L2761 1517L2758 1519L2751 1525L2751 1530L2746 1538L2747 1541L2741 1554L2733 1552L2734 1556L2734 1562L2733 1563L2732 1563L2731 1567L2732 1572L2729 1575L2727 1573L2726 1575L2722 1556L2719 1556L2718 1563L2716 1564L2714 1561L2713 1562L2712 1557L2714 1552L2719 1551L2720 1549L2721 1548L2722 1543L2724 1543L2725 1542L2721 1540L2704 1540L2698 1538L2698 1531L2697 1528L2695 1531L2694 1531L2692 1529L2690 1526L2689 1526L2690 1528L2688 1528L2684 1524L2684 1526L2681 1532L2685 1536L2688 1536L2690 1539L2688 1540L2685 1540L2683 1543L2681 1543L2680 1546L2681 1547L2687 1550L2686 1556L2687 1559L2687 1561L2689 1562L2689 1563L2690 1571L2690 1575L2689 1575L2691 1578L2689 1577L2687 1579L2687 1574L2686 1573L2686 1578L2684 1579L2683 1577L2683 1578L2681 1578L2681 1578L2682 1573L2679 1570L2682 1573L2679 1576L2671 1580L2669 1583L2670 1588L2668 1592L2664 1596L2662 1595L2663 1596L2662 1597L2656 1599L2655 1599L2655 1597L2652 1598L2652 1600L2654 1600L2648 1605L2641 1614L2637 1616L2632 1621L2624 1626L2623 1632L2618 1634L2613 1634L2610 1640L2606 1639L2603 1641L2601 1647L2602 1654L2601 1656L2603 1664L2602 1662L2601 1663L2603 1665L2602 1672L2599 1679L2597 1686L2598 1687L2598 1696L2593 1697L2589 1704L2590 1706L2594 1708L2590 1707L2584 1709L2582 1711L2581 1716L2575 1719L2571 1717L2566 1711L2563 1705L2562 1700L2564 1704L2565 1704L2563 1700L2562 1699L2557 1686L2549 1673L2544 1653L2540 1647L2538 1644L2539 1644L2538 1642L2538 1641L2537 1641L2533 1633L2529 1610L2530 1606L2530 1605L2528 1607L2528 1606L2528 1603L2530 1603L2528 1603L2527 1598L2529 1589L2528 1584L2526 1581L2527 1580L2526 1580L2531 1577L2525 1578L2527 1575L2525 1575L2526 1573L2528 1572L2522 1571L2523 1572L2523 1573L2520 1576L2522 1577L2523 1579L2520 1583L2510 1588L2505 1587L2500 1583L2490 1571L2491 1570L2493 1571L2502 1568L2505 1563L2503 1564L2497 1566L2492 1565L2486 1561L2484 1557L2488 1554L2482 1557L2482 1554ZM2739 1732L2738 1732L2737 1730L2737 1728L2739 1728L2739 1732ZM2737 1726L2736 1727L2736 1726L2737 1726ZM2731 1717L2731 1717L2731 1716L2731 1717ZM2735 1719L2735 1719L2735 1718L2735 1719ZM2725 1694L2724 1694L2724 1691L2725 1690L2725 1694ZM2727 1685L2726 1685L2726 1684L2727 1685ZM2727 1684L2725 1680L2727 1677L2728 1677L2727 1671L2729 1664L2731 1663L2731 1666L2729 1669L2730 1674L2729 1675L2727 1679L2727 1684ZM2730 1679L2731 1680L2730 1679L2730 1679ZM1645 907L1648 906L1651 903L1654 903L1651 906L1649 910L1653 912L1652 919L1656 918L1657 920L1655 923L1658 921L1664 924L1663 927L1662 928L1664 930L1662 932L1664 934L1664 936L1661 937L1661 940L1660 943L1656 943L1656 948L1654 951L1650 953L1647 953L1642 956L1634 963L1622 967L1621 971L1619 971L1617 971L1617 972L1613 973L1598 970L1595 967L1596 965L1596 965L1593 966L1589 963L1588 961L1586 963L1573 964L1573 958L1575 960L1579 958L1583 952L1585 951L1584 951L1579 953L1581 951L1580 951L1580 948L1584 946L1583 945L1578 948L1577 946L1578 943L1575 942L1567 941L1562 943L1560 940L1561 939L1568 937L1569 938L1572 936L1581 936L1582 932L1580 934L1576 933L1575 931L1581 927L1580 925L1577 925L1576 924L1571 923L1561 927L1555 924L1558 922L1561 924L1560 922L1559 918L1564 921L1567 919L1563 918L1562 916L1565 916L1562 912L1563 911L1566 912L1564 910L1565 908L1569 911L1570 913L1573 912L1574 916L1576 915L1576 911L1571 907L1575 906L1573 904L1569 904L1571 902L1576 902L1586 912L1585 914L1587 915L1586 919L1585 920L1583 919L1586 923L1586 926L1588 927L1589 931L1592 922L1593 921L1595 923L1596 912L1598 910L1605 918L1606 911L1612 908L1617 916L1619 919L1619 917L1617 909L1621 909L1624 914L1628 908L1632 910L1635 908L1636 906L1635 902L1638 900L1640 900L1645 907ZM2021 1245L2023 1245L2026 1249L2028 1250L2029 1252L2026 1255L2023 1255L2020 1259L2011 1277L2008 1277L2006 1279L1995 1278L1993 1281L1987 1282L1984 1284L1978 1284L1973 1281L1965 1274L1963 1268L1961 1268L1965 1266L1964 1260L1967 1258L1964 1257L1966 1255L1968 1256L1971 1256L1970 1253L1972 1251L1978 1255L1987 1255L1988 1251L1989 1251L1995 1250L1996 1248L1999 1249L2003 1247L2005 1243L2006 1243L2015 1243L2018 1246L2021 1245ZM968 1648L965 1648L955 1652L951 1650L950 1651L948 1655L943 1660L940 1658L937 1661L932 1661L933 1666L931 1666L929 1669L927 1669L925 1665L922 1665L923 1660L918 1659L915 1660L915 1659L909 1655L906 1654L908 1652L909 1648L921 1639L931 1640L936 1640L941 1638L940 1638L945 1639L950 1638L954 1640L956 1640L955 1639L957 1640L962 1644L959 1643L959 1644L961 1644L962 1646L965 1646L964 1644L968 1648ZM936 1634L934 1635L936 1634L937 1633L936 1634ZM941 1633L940 1633L941 1633L941 1633ZM1082 1599L1084 1605L1082 1607L1083 1609L1080 1611L1082 1613L1082 1617L1079 1615L1071 1615L1065 1614L1061 1617L1059 1615L1055 1613L1057 1610L1072 1612L1077 1610L1072 1606L1073 1602L1066 1599L1066 1598L1071 1597L1082 1599ZM1072 1609L1072 1610L1069 1609L1067 1607L1072 1609ZM1193 1748L1186 1740L1189 1738L1188 1733L1193 1732L1196 1730L1197 1728L1194 1728L1193 1724L1195 1722L1202 1717L1200 1714L1205 1717L1212 1722L1215 1727L1213 1736L1216 1731L1217 1731L1220 1732L1228 1739L1228 1744L1227 1747L1228 1748L1227 1750L1221 1751L1222 1753L1219 1758L1224 1766L1227 1766L1228 1770L1233 1780L1235 1781L1232 1781L1229 1780L1227 1780L1225 1783L1220 1784L1220 1785L1217 1784L1215 1787L1212 1788L1208 1786L1203 1781L1202 1777L1201 1776L1200 1773L1201 1764L1205 1761L1203 1758L1203 1756L1199 1755L1200 1749L1199 1748L1193 1748ZM1633 1675L1644 1674L1648 1672L1663 1672L1663 1676L1661 1677L1663 1679L1663 1682L1653 1684L1650 1690L1649 1688L1648 1689L1648 1688L1646 1687L1646 1685L1645 1685L1649 1683L1648 1682L1646 1683L1645 1681L1649 1679L1641 1681L1641 1680L1639 1680L1637 1679L1638 1677L1636 1677L1633 1675ZM1639 1689L1638 1688L1639 1688L1639 1687L1639 1689ZM1641 1688L1640 1689L1641 1687L1641 1688ZM1641 1685L1640 1684L1641 1683L1641 1685ZM1640 1680L1640 1682L1639 1681L1640 1680ZM1697 1715L1693 1716L1695 1713L1694 1709L1693 1709L1693 1706L1688 1700L1676 1701L1670 1709L1667 1709L1666 1705L1663 1704L1663 1700L1662 1701L1660 1698L1656 1697L1654 1694L1654 1692L1653 1692L1652 1690L1651 1690L1650 1691L1650 1691L1653 1684L1663 1682L1663 1679L1661 1677L1663 1676L1663 1672L1669 1673L1669 1674L1671 1674L1676 1676L1686 1675L1685 1677L1687 1679L1691 1677L1693 1680L1695 1678L1697 1677L1702 1679L1706 1677L1706 1674L1710 1676L1712 1682L1716 1686L1713 1689L1717 1689L1717 1695L1720 1697L1718 1700L1719 1705L1721 1705L1721 1708L1722 1709L1721 1710L1720 1712L1723 1713L1723 1716L1718 1715L1717 1717L1720 1719L1718 1724L1715 1724L1713 1723L1711 1727L1709 1728L1705 1726L1706 1723L1705 1716L1702 1714L1699 1715L1697 1715ZM878 1653L879 1647L878 1645L883 1637L896 1637L896 1634L886 1625L890 1625L890 1619L908 1619L908 1639L914 1640L914 1638L918 1641L909 1648L908 1652L906 1654L904 1655L905 1656L900 1660L899 1661L894 1659L886 1659L878 1653ZM1183 1679L1183 1677L1184 1677L1183 1679ZM2006 1384L2008 1387L2005 1387L2005 1386L2004 1386L2004 1384L2005 1384L2006 1383L2006 1384ZM2009 1391L2010 1392L2008 1393L2006 1391L2007 1390L2009 1391ZM2007 1381L2006 1381L2006 1379L2007 1378L2007 1381ZM2001 1370L1999 1370L1996 1366L1997 1366L1999 1366L1998 1367L2001 1370ZM2034 1376L2035 1378L2041 1380L2043 1386L2046 1387L2045 1389L2042 1387L2040 1384L2037 1383L2036 1382L2031 1378L2029 1378L2033 1375L2034 1376ZM2038 1374L2037 1375L2036 1373L2038 1374ZM2047 1378L2045 1379L2045 1377L2045 1376L2047 1378ZM2048 1355L2045 1354L2046 1352L2048 1353L2048 1355ZM2035 1390L2034 1389L2035 1389L2035 1390ZM2031 1411L2029 1411L2029 1409L2031 1411L2031 1411ZM2072 1420L2071 1419L2072 1416L2072 1420ZM2070 1402L2069 1402L2069 1400L2070 1401L2070 1402ZM2069 1405L2073 1402L2074 1403L2069 1405ZM2055 1402L2055 1402L2054 1400L2055 1399L2055 1402ZM2053 1400L2051 1401L2051 1400L2053 1400L2053 1400ZM2055 1409L2054 1409L2054 1408L2055 1409ZM2068 1391L2071 1392L2068 1393L2066 1392L2068 1391ZM2060 1395L2061 1393L2063 1393L2060 1395ZM2059 1404L2057 1404L2059 1403L2061 1402L2059 1404ZM2065 1406L2063 1407L2063 1406L2064 1406L2065 1406ZM2044 1394L2043 1395L2043 1393L2044 1394ZM2045 1404L2045 1405L2043 1406L2044 1404L2045 1404ZM2050 1392L2050 1393L2047 1390L2048 1389L2050 1390L2050 1392ZM2053 1394L2052 1394L2050 1393L2053 1394ZM2061 1386L2060 1387L2059 1385L2060 1384L2058 1381L2060 1381L2062 1382L2061 1386ZM2064 1372L2066 1374L2066 1375L2065 1375L2065 1376L2062 1376L2061 1375L2062 1374L2061 1375L2059 1374L2059 1372L2062 1371L2064 1372ZM2057 1357L2054 1357L2056 1356L2057 1357ZM2054 1363L2054 1365L2052 1364L2051 1365L2051 1363L2054 1363ZM2054 1396L2053 1396L2053 1395L2055 1395L2054 1396ZM2045 1400L2044 1400L2045 1399L2045 1400ZM2078 1415L2077 1414L2077 1412L2079 1409L2082 1408L2082 1409L2081 1413L2078 1415ZM2039 1419L2042 1419L2041 1420L2043 1422L2047 1421L2055 1422L2057 1422L2058 1424L2063 1422L2062 1426L2048 1427L2047 1425L2045 1424L2036 1423L2036 1419L2037 1420L2037 1418L2039 1419ZM2063 1340L2066 1342L2066 1344L2063 1347L2064 1350L2061 1353L2051 1350L2048 1352L2045 1350L2041 1353L2038 1353L2039 1357L2042 1359L2043 1361L2039 1358L2037 1359L2040 1361L2039 1363L2037 1360L2034 1359L2035 1362L2037 1363L2034 1363L2033 1360L2029 1358L2029 1355L2026 1356L2026 1362L2033 1374L2032 1375L2032 1373L2029 1372L2029 1374L2030 1375L2031 1375L2026 1378L2033 1380L2037 1384L2040 1385L2041 1392L2040 1393L2035 1388L2030 1390L2032 1393L2034 1394L2035 1396L2032 1397L2029 1395L2027 1394L2032 1408L2027 1404L2026 1404L2025 1408L2021 1401L2019 1403L2019 1405L2017 1403L2016 1400L2017 1396L2011 1390L2014 1386L2017 1386L2018 1384L2020 1385L2029 1389L2029 1388L2032 1387L2024 1383L2023 1384L2020 1383L2015 1385L2013 1382L2012 1384L2008 1377L2009 1377L2011 1377L2011 1375L2008 1376L2003 1372L2000 1367L2002 1367L2004 1365L2003 1363L2007 1361L2008 1357L2010 1355L2010 1352L2016 1351L2020 1348L2025 1348L2027 1347L2028 1345L2036 1345L2041 1343L2045 1342L2048 1345L2050 1345L2053 1347L2059 1346L2062 1344L2061 1340L2063 1340ZM1799 1688L1800 1689L1799 1693L1804 1697L1803 1703L1803 1704L1802 1705L1805 1706L1805 1711L1804 1712L1807 1716L1805 1724L1806 1726L1805 1731L1807 1735L1812 1739L1809 1742L1803 1742L1780 1752L1773 1750L1769 1749L1772 1748L1772 1746L1772 1744L1770 1743L1768 1733L1772 1720L1775 1718L1774 1712L1773 1709L1773 1707L1772 1697L1771 1693L1772 1689L1790 1689L1794 1690L1797 1688L1799 1688ZM1895 1258L1892 1256L1889 1257L1886 1255L1884 1256L1886 1257L1884 1257L1876 1257L1876 1249L1878 1242L1881 1238L1881 1237L1875 1234L1870 1235L1869 1233L1867 1234L1865 1230L1863 1229L1865 1224L1863 1223L1861 1219L1862 1217L1864 1216L1863 1214L1862 1213L1862 1212L1860 1209L1860 1207L1859 1205L1861 1203L1861 1202L1862 1199L1859 1192L1862 1191L1864 1192L1867 1191L1867 1188L1870 1186L1870 1183L1867 1180L1867 1179L1870 1179L1872 1173L1872 1168L1871 1166L1872 1162L1880 1161L1882 1164L1881 1165L1882 1165L1883 1163L1885 1164L1885 1166L1886 1158L1892 1158L1896 1163L1898 1163L1893 1158L1890 1157L1889 1151L1886 1151L1886 1149L1890 1148L1890 1147L1887 1142L1887 1140L1893 1142L1897 1142L1900 1144L1900 1146L1899 1148L1901 1148L1902 1149L1904 1148L1907 1150L1910 1149L1911 1151L1908 1155L1909 1156L1914 1157L1918 1153L1921 1153L1926 1148L1930 1149L1934 1153L1937 1153L1939 1158L1943 1160L1944 1169L1941 1175L1946 1180L1946 1183L1948 1188L1946 1192L1947 1197L1949 1198L1950 1201L1948 1208L1946 1207L1945 1205L1943 1205L1943 1205L1944 1207L1936 1210L1929 1215L1925 1215L1923 1218L1921 1216L1922 1219L1925 1223L1924 1225L1927 1230L1938 1240L1937 1243L1935 1243L1934 1246L1928 1250L1930 1253L1929 1256L1931 1257L1930 1259L1927 1256L1925 1257L1922 1256L1922 1257L1917 1258L1910 1260L1909 1259L1904 1258L1904 1261L1902 1262L1902 1261L1900 1259L1898 1258L1895 1258ZM1937 1149L1937 1151L1935 1150L1934 1152L1932 1150L1932 1146L1934 1144L1937 1146L1936 1148L1937 1149ZM1942 1157L1942 1158L1939 1158L1939 1156L1938 1154L1942 1157ZM1913 1149L1911 1149L1910 1147L1912 1147L1913 1149ZM1883 1142L1884 1139L1884 1140L1886 1141L1883 1141L1883 1142ZM2234 1348L2228 1342L2226 1342L2225 1344L2219 1343L2218 1344L2215 1343L2217 1340L2218 1337L2215 1327L2208 1322L2205 1321L2200 1317L2201 1315L2206 1315L2216 1320L2228 1320L2238 1326L2238 1328L2240 1328L2245 1326L2248 1328L2249 1326L2253 1329L2257 1330L2256 1334L2264 1338L2262 1340L2262 1341L2267 1346L2265 1349L2262 1347L2258 1347L2257 1345L2253 1344L2248 1347L2234 1348ZM1634 1663L1645 1663L1646 1661L1650 1661L1656 1664L1660 1663L1661 1664L1662 1665L1658 1666L1648 1663L1647 1665L1642 1666L1642 1667L1634 1667L1632 1668L1632 1665L1633 1664L1636 1666L1646 1664L1639 1664L1636 1665L1634 1663ZM1895 1325L1896 1334L1892 1345L1888 1342L1889 1340L1887 1340L1887 1337L1886 1337L1887 1336L1886 1333L1887 1333L1886 1332L1887 1329L1891 1326L1893 1327L1894 1323L1895 1323L1895 1325ZM1876 1257L1873 1260L1870 1260L1869 1260L1870 1261L1865 1267L1864 1270L1861 1274L1861 1277L1860 1278L1860 1279L1862 1278L1862 1276L1864 1275L1868 1275L1868 1278L1870 1282L1868 1284L1872 1289L1871 1292L1866 1293L1867 1296L1870 1297L1869 1304L1871 1306L1874 1307L1876 1307L1877 1308L1875 1312L1872 1314L1865 1320L1861 1322L1858 1321L1854 1320L1853 1318L1851 1318L1851 1317L1847 1318L1842 1316L1841 1315L1839 1315L1833 1320L1831 1324L1832 1331L1829 1330L1827 1332L1822 1331L1820 1332L1817 1330L1817 1328L1814 1328L1813 1327L1808 1325L1807 1325L1806 1327L1800 1327L1797 1325L1794 1326L1792 1324L1787 1321L1786 1322L1786 1320L1782 1318L1782 1317L1785 1315L1788 1301L1789 1299L1788 1298L1788 1300L1789 1287L1792 1290L1795 1295L1793 1290L1788 1285L1788 1284L1790 1284L1789 1276L1782 1273L1779 1268L1780 1266L1778 1264L1779 1262L1783 1263L1780 1262L1775 1262L1776 1259L1772 1259L1772 1257L1769 1257L1761 1254L1757 1254L1756 1252L1753 1251L1757 1249L1754 1247L1758 1247L1753 1246L1753 1243L1768 1239L1770 1239L1773 1243L1776 1242L1779 1242L1780 1243L1781 1241L1782 1242L1786 1242L1784 1239L1784 1233L1781 1226L1787 1226L1789 1230L1798 1232L1804 1229L1801 1229L1802 1226L1814 1220L1816 1217L1816 1208L1819 1205L1825 1204L1826 1207L1828 1209L1828 1210L1831 1209L1833 1213L1836 1213L1837 1216L1840 1216L1842 1217L1841 1221L1845 1222L1849 1219L1848 1222L1849 1224L1853 1226L1855 1228L1858 1228L1860 1229L1862 1229L1865 1230L1867 1234L1869 1233L1870 1235L1875 1234L1881 1237L1881 1238L1878 1242L1876 1249L1875 1256L1876 1257ZM1788 1282L1788 1283L1786 1280L1788 1282ZM1192 1653L1189 1654L1190 1652L1188 1650L1191 1651L1192 1653ZM1187 1635L1185 1635L1185 1633L1188 1635L1187 1635ZM1184 1638L1183 1638L1182 1637L1183 1634L1184 1635L1184 1638ZM1188 1639L1187 1639L1187 1638L1188 1639ZM1254 1777L1256 1775L1258 1772L1258 1769L1260 1765L1260 1764L1256 1759L1255 1752L1261 1742L1271 1746L1277 1751L1277 1752L1278 1751L1279 1753L1280 1756L1282 1754L1283 1759L1277 1768L1273 1776L1270 1778L1268 1778L1267 1777L1265 1777L1262 1776L1259 1779L1254 1777ZM1238 1270L1238 1270L1238 1269L1238 1270ZM1237 1269L1236 1269L1236 1265L1237 1265L1237 1269ZM1170 1616L1169 1616L1169 1616L1170 1616ZM2000 1038L2002 1040L2002 1042L2000 1042L2000 1044L1997 1043L1997 1040L1998 1040L1998 1041L1998 1038L2000 1038ZM1997 1042L1995 1043L1995 1041L1997 1042ZM2042 918L2040 911L2037 906L2037 901L2039 898L2040 892L2036 884L2036 882L2038 879L2037 877L2035 876L2035 865L2036 863L2033 858L2032 858L2031 855L2029 852L2020 847L2009 837L2009 835L2006 833L2007 832L2011 833L2011 827L2016 827L2023 838L2024 842L2033 844L2037 842L2039 840L2040 840L2049 845L2051 844L2052 839L2056 837L2057 835L2058 826L2060 816L2065 808L2071 808L2076 804L2079 804L2084 811L2091 815L2093 821L2088 829L2090 834L2084 837L2088 839L2085 848L2087 856L2093 860L2100 870L2099 874L2092 885L2091 890L2099 911L2101 918L2101 921L2097 922L2098 923L2096 931L2098 932L2098 933L2096 937L2097 941L2101 943L2100 947L2101 952L2105 956L2105 960L2102 965L2100 966L2101 967L2112 978L2115 985L2112 994L2093 1019L2077 1035L2075 1036L2072 1034L2065 1037L2066 1033L2064 1037L2062 1037L2060 1036L2060 1039L2058 1040L2057 1039L2046 1043L2044 1045L2035 1046L2032 1049L2030 1049L2032 1045L2029 1041L2028 1044L2025 1045L2026 1038L2019 1035L2018 1033L2016 1035L2014 1033L2014 1026L2016 1015L2015 1014L2016 1013L2013 1004L2013 998L2012 995L2011 991L2015 982L2017 982L2015 978L2019 978L2023 976L2022 973L2023 973L2023 971L2024 972L2025 968L2028 967L2036 959L2043 948L2046 942L2049 940L2053 940L2053 925L2052 924L2047 921L2046 919L2046 916L2044 918L2042 918ZM2020 1039L2018 1038L2018 1036L2020 1039ZM2012 977L2014 977L2013 979L2013 979L2011 978L2011 976L2012 976L2012 977ZM2022 1038L2024 1039L2023 1040L2024 1042L2023 1042L2021 1040L2022 1038ZM2015 1035L2014 1036L2013 1036L2012 1033L2013 1033L2015 1035ZM2018 1043L2017 1043L2017 1042L2019 1041L2018 1043ZM2016 1043L2015 1043L2016 1042L2016 1043ZM2048 937L2046 937L2046 936L2048 935L2050 936L2048 937ZM2153 1745L2150 1741L2147 1733L2141 1728L2139 1725L2130 1721L2133 1715L2140 1715L2141 1714L2141 1704L2143 1698L2143 1694L2146 1691L2148 1692L2149 1691L2151 1681L2157 1673L2161 1671L2165 1656L2170 1656L2173 1654L2176 1657L2179 1650L2184 1654L2188 1654L2190 1652L2192 1654L2201 1654L2208 1657L2222 1672L2224 1674L2218 1682L2218 1690L2226 1688L2229 1689L2227 1693L2235 1706L2240 1710L2270 1720L2280 1720L2249 1751L2240 1750L2235 1752L2230 1754L2229 1757L2220 1759L2219 1760L2211 1760L2208 1757L2198 1761L2195 1765L2181 1763L2169 1756L2160 1755L2158 1752L2157 1746L2153 1746L2153 1745ZM2074 1093L2070 1092L2065 1093L2060 1087L2053 1083L2053 1084L2051 1083L2043 1087L2045 1078L2043 1077L2041 1079L2038 1077L2035 1072L2037 1069L2035 1069L2034 1067L2035 1063L2035 1061L2041 1059L2041 1058L2044 1056L2054 1055L2055 1053L2066 1054L2070 1056L2079 1057L2080 1056L2082 1058L2079 1060L2074 1069L2075 1080L2078 1087L2075 1088L2074 1093ZM2026 1072L2030 1073L2033 1076L2031 1076L2027 1080L2024 1080L2022 1085L2020 1086L2020 1084L2022 1081L2019 1079L2020 1077L2019 1075L2023 1075L2023 1073L2026 1072ZM2029 1068L2028 1069L2028 1069L2025 1071L2024 1068L2021 1066L2025 1066L2026 1063L2027 1065L2029 1065L2030 1068L2029 1068ZM2033 1074L2031 1073L2032 1071L2033 1072L2033 1074ZM2165 1656L2164 1647L2169 1635L2170 1627L2174 1627L2175 1624L2182 1622L2186 1617L2190 1627L2193 1639L2198 1647L2199 1643L2202 1648L2212 1652L2217 1659L2222 1663L2223 1665L2224 1667L2225 1667L2228 1670L2231 1671L2231 1672L2229 1673L2227 1675L2225 1674L2224 1674L2208 1657L2201 1654L2192 1654L2190 1652L2188 1654L2184 1654L2179 1650L2176 1657L2173 1654L2170 1656L2165 1656ZM2201 1637L2201 1638L2200 1637L2201 1637ZM2201 1641L2204 1642L2200 1641L2200 1639L2201 1641ZM906 1654L909 1655L915 1659L915 1660L918 1659L923 1660L923 1664L921 1667L918 1667L913 1666L915 1667L902 1663L899 1661L900 1660L905 1656L904 1655L906 1654ZM2169 1574L2114 1574L2115 1573L2114 1572L2112 1574L2050 1574L2050 1495L2047 1483L2050 1476L2049 1470L2052 1466L2052 1467L2054 1468L2059 1466L2072 1469L2075 1471L2085 1473L2091 1476L2094 1475L2099 1471L2102 1471L2104 1468L2109 1467L2106 1469L2108 1469L2110 1468L2111 1467L2115 1468L2119 1467L2121 1470L2119 1468L2118 1470L2121 1473L2123 1471L2123 1470L2126 1473L2131 1472L2132 1473L2137 1472L2142 1470L2149 1491L2147 1494L2144 1508L2142 1511L2138 1508L2132 1502L2131 1497L2127 1491L2126 1486L2124 1490L2126 1493L2127 1498L2129 1502L2135 1509L2136 1513L2138 1517L2140 1523L2152 1547L2158 1553L2155 1554L2155 1555L2157 1564L2159 1566L2162 1568L2169 1574ZM1082 1617L1082 1613L1080 1611L1083 1609L1082 1607L1084 1604L1083 1603L1082 1599L1084 1597L1090 1597L1098 1600L1100 1599L1103 1603L1108 1604L1104 1605L1113 1607L1116 1610L1116 1611L1113 1615L1111 1613L1107 1612L1102 1612L1095 1615L1092 1613L1089 1614L1086 1621L1082 1617ZM1187 1646L1186 1646L1185 1642L1187 1643L1187 1646ZM2232 1684L2229 1689L2226 1688L2218 1690L2218 1682L2225 1674L2227 1675L2229 1673L2231 1672L2234 1675L2234 1678L2226 1684L2225 1683L2226 1684L2230 1683L2232 1684ZM1500 276L1585 276L1501 276L1502 279L1505 280L1511 276L1549 276L1554 284L1557 297L1564 294L1565 292L1569 276L1587 276L1588 277L1589 291L1588 304L1583 321L1569 348L1568 353L1568 357L1569 357L1572 349L1581 340L1585 332L1591 326L1600 306L1604 301L1608 301L1608 310L1615 311L1625 317L1628 315L1637 293L1646 287L1663 291L1676 298L1686 312L1685 316L1678 323L1675 328L1669 338L1665 341L1655 344L1655 345L1658 352L1658 354L1655 358L1648 361L1645 365L1637 365L1632 370L1634 374L1641 379L1641 381L1635 389L1630 393L1628 392L1619 394L1613 392L1608 389L1606 389L1601 396L1598 403L1598 412L1599 417L1602 419L1606 418L1606 419L1607 422L1606 441L1608 442L1610 450L1603 456L1599 467L1594 469L1589 477L1591 480L1590 482L1583 519L1583 523L1584 526L1586 524L1589 517L1591 513L1597 516L1605 523L1607 527L1607 529L1605 530L1598 524L1593 527L1595 535L1598 539L1602 540L1607 546L1611 543L1614 543L1616 544L1617 550L1617 559L1614 566L1599 559L1591 560L1590 562L1584 569L1583 569L1578 565L1577 565L1574 568L1576 572L1581 574L1582 582L1585 587L1588 587L1591 586L1594 588L1599 589L1601 593L1600 598L1605 608L1606 623L1605 631L1602 632L1598 626L1595 626L1591 632L1588 633L1584 637L1578 634L1583 640L1590 635L1592 642L1592 646L1590 651L1591 652L1594 649L1596 639L1598 638L1600 639L1605 653L1607 656L1608 661L1606 665L1604 666L1597 665L1598 668L1593 671L1589 672L1580 667L1582 658L1581 655L1580 661L1577 665L1578 668L1577 673L1579 676L1587 677L1596 681L1595 694L1594 695L1585 696L1578 702L1577 702L1568 697L1562 692L1558 684L1556 689L1553 690L1545 681L1552 693L1547 696L1543 701L1539 702L1527 696L1528 698L1535 702L1533 705L1527 705L1524 706L1527 709L1528 706L1532 707L1546 701L1547 698L1549 697L1559 697L1561 697L1568 704L1570 705L1571 708L1580 714L1579 731L1577 733L1577 740L1559 728L1556 722L1554 710L1550 710L1547 713L1533 721L1536 722L1552 714L1553 725L1553 728L1548 731L1549 733L1553 730L1554 730L1564 740L1575 747L1576 752L1580 752L1575 759L1575 764L1576 768L1577 762L1580 760L1582 761L1583 780L1585 790L1584 792L1581 793L1576 792L1576 780L1573 793L1567 792L1562 789L1560 786L1557 774L1554 769L1541 758L1533 758L1529 756L1528 757L1529 759L1542 761L1543 764L1543 770L1538 774L1533 777L1516 776L1520 779L1519 785L1516 789L1509 793L1515 792L1520 794L1534 792L1535 794L1534 795L1528 798L1524 802L1524 805L1526 806L1530 800L1532 799L1538 798L1545 795L1553 797L1563 802L1577 802L1578 803L1577 805L1570 809L1570 812L1561 813L1563 818L1561 818L1557 818L1558 821L1557 822L1551 826L1548 827L1549 830L1545 833L1543 837L1535 843L1508 854L1501 853L1498 856L1493 855L1494 858L1490 860L1486 858L1477 850L1478 855L1476 856L1478 862L1469 871L1465 878L1465 881L1459 895L1457 897L1456 897L1454 902L1448 907L1446 906L1441 902L1444 909L1436 917L1436 914L1435 913L1433 918L1431 918L1429 916L1427 918L1426 921L1422 923L1420 922L1420 920L1422 916L1422 913L1427 905L1422 903L1418 903L1422 906L1420 909L1419 915L1415 912L1418 917L1418 920L1414 922L1398 924L1398 924L1404 929L1403 930L1397 936L1393 934L1389 934L1389 936L1390 940L1393 939L1398 949L1395 952L1393 953L1392 955L1384 953L1390 957L1392 956L1394 957L1393 962L1395 966L1392 969L1392 971L1390 971L1389 976L1386 981L1382 981L1378 978L1379 980L1384 983L1381 988L1379 989L1371 989L1378 992L1377 1001L1379 1004L1379 1007L1378 1009L1374 1010L1377 1011L1377 1012L1373 1030L1370 1035L1361 1034L1367 1036L1368 1039L1369 1044L1367 1047L1360 1045L1363 1048L1361 1049L1359 1049L1359 1047L1356 1047L1355 1045L1358 1040L1354 1045L1346 1041L1346 1038L1350 1036L1353 1032L1346 1036L1340 1033L1339 1030L1341 1021L1340 1023L1334 1026L1331 1029L1328 1030L1325 1028L1322 1029L1323 1031L1322 1031L1320 1031L1318 1029L1322 1025L1316 1025L1316 1022L1314 1020L1311 1019L1310 1014L1307 1013L1308 1011L1306 1006L1312 1002L1309 1002L1307 1004L1304 1004L1303 1001L1304 999L1297 994L1297 989L1302 982L1299 983L1296 986L1290 977L1285 966L1286 962L1285 960L1297 955L1295 955L1296 953L1289 956L1284 958L1283 955L1286 949L1288 947L1292 947L1292 945L1295 944L1296 944L1298 949L1300 950L1299 944L1297 942L1295 942L1290 932L1293 942L1292 943L1288 946L1289 942L1287 943L1282 955L1281 955L1279 952L1277 933L1276 932L1275 929L1284 920L1289 918L1283 919L1277 926L1274 926L1272 923L1268 923L1268 918L1269 913L1267 913L1266 911L1279 900L1281 897L1288 891L1282 895L1270 908L1264 909L1264 903L1266 897L1270 892L1276 891L1266 890L1263 888L1261 884L1262 877L1270 870L1275 868L1281 870L1288 871L1293 875L1294 874L1288 870L1288 869L1291 867L1290 867L1282 868L1277 866L1270 868L1266 873L1263 873L1264 866L1268 856L1284 860L1288 851L1288 850L1285 851L1284 854L1278 856L1273 854L1272 853L1266 854L1270 845L1274 842L1277 843L1284 847L1289 845L1292 840L1292 839L1288 841L1289 831L1296 830L1297 829L1295 827L1289 828L1292 815L1293 814L1297 812L1295 808L1297 805L1292 806L1289 804L1285 806L1277 804L1270 797L1260 793L1255 785L1258 781L1272 783L1276 785L1285 793L1291 795L1293 794L1287 788L1287 780L1282 775L1289 777L1290 776L1286 772L1279 772L1275 770L1270 770L1269 766L1271 761L1280 757L1282 754L1278 756L1273 755L1268 759L1266 758L1265 756L1268 754L1269 750L1267 751L1266 744L1263 739L1262 735L1263 732L1261 734L1262 740L1265 745L1265 749L1262 755L1261 756L1260 755L1260 761L1257 764L1252 764L1247 762L1244 758L1243 754L1247 741L1252 732L1251 731L1247 738L1244 738L1244 734L1246 734L1247 733L1244 729L1245 728L1249 728L1251 725L1253 721L1253 715L1251 712L1249 710L1247 713L1243 711L1243 707L1246 704L1247 700L1246 695L1243 698L1241 693L1239 692L1240 684L1242 684L1238 671L1235 669L1228 671L1233 668L1234 666L1233 660L1237 656L1231 650L1228 642L1222 637L1218 629L1214 624L1214 623L1217 618L1215 611L1209 608L1206 604L1188 592L1179 588L1173 588L1167 584L1166 584L1162 589L1160 590L1157 585L1151 591L1146 593L1144 592L1141 588L1139 589L1135 593L1131 589L1130 589L1129 592L1133 599L1132 600L1117 595L1106 584L1105 582L1111 575L1119 571L1118 570L1107 569L1103 567L1101 563L1103 556L1096 564L1094 563L1092 561L1093 559L1089 554L1088 552L1090 549L1094 547L1103 545L1110 547L1114 540L1119 538L1131 539L1136 543L1135 538L1137 532L1137 530L1133 524L1132 524L1123 532L1119 531L1114 528L1110 533L1108 535L1100 531L1099 529L1099 526L1094 523L1099 517L1096 517L1093 519L1087 518L1084 514L1079 512L1074 505L1072 500L1074 496L1073 490L1076 484L1084 479L1086 477L1091 478L1100 471L1110 467L1111 465L1110 462L1116 457L1126 453L1134 452L1139 453L1142 450L1147 436L1152 404L1155 400L1158 398L1156 396L1150 399L1146 400L1142 403L1136 399L1132 400L1129 397L1128 391L1130 382L1136 369L1144 363L1155 343L1163 340L1166 343L1170 350L1168 338L1168 334L1170 330L1173 330L1177 331L1184 336L1186 335L1188 325L1189 318L1188 294L1192 286L1196 281L1201 281L1207 284L1216 298L1225 308L1231 318L1234 320L1231 313L1221 300L1212 281L1207 277L1207 276L1264 276L1264 300L1270 285L1271 276L1269 276L1286 276L1291 283L1296 282L1301 283L1305 282L1303 278L1296 276L1290 276L1334 276L1347 288L1353 291L1355 286L1354 276L1358 276L1344 276L1386 276L1335 276L1500 276ZM1273 807L1280 811L1281 817L1279 820L1272 824L1262 827L1258 823L1263 821L1262 819L1255 818L1251 815L1252 807L1257 807L1252 804L1252 801L1253 798L1256 796L1266 799L1273 807ZM1290 819L1288 819L1287 813L1287 810L1289 808L1293 810L1291 813L1290 819ZM1265 774L1261 773L1260 772L1264 767L1266 771L1265 774ZM1250 718L1245 725L1241 722L1240 723L1238 720L1240 718L1245 718L1248 716L1250 718ZM1083 541L1080 541L1075 538L1076 535L1079 534L1086 538L1085 540L1083 541ZM1546 778L1546 786L1541 789L1538 792L1534 789L1520 792L1520 788L1523 784L1523 779L1524 778L1528 780L1534 779L1542 774L1546 778ZM1613 287L1612 289L1610 288L1604 276L1609 276L1612 279L1613 287ZM1624 414L1620 421L1613 420L1610 417L1609 413L1610 408L1615 403L1620 401L1625 402L1626 408L1624 414ZM1610 511L1609 512L1607 492L1610 488L1611 504L1610 511ZM1614 597L1613 598L1609 580L1609 569L1611 568L1613 571L1614 597ZM1620 622L1621 630L1622 633L1625 632L1626 637L1624 639L1613 638L1611 635L1611 626L1614 623L1615 625L1620 622ZM1620 526L1619 526L1618 525L1622 515L1623 516L1624 520L1623 523L1620 526ZM1430 924L1428 924L1428 922L1428 920L1430 920L1430 921L1430 924ZM1337 1030L1336 1032L1332 1030L1338 1026L1337 1030ZM1283 780L1279 780L1279 777L1282 777L1284 779L1283 780ZM1734 1008L1733 1009L1731 1006L1734 1008ZM1733 1016L1731 1014L1731 1012L1733 1013L1733 1016ZM1728 1001L1729 1003L1727 1003L1726 1001L1728 1001ZM1734 999L1733 1002L1732 1002L1733 1004L1733 1005L1732 1005L1730 1002L1728 998L1730 997L1734 999ZM1736 999L1735 1000L1734 999L1734 997L1736 999ZM1926 1125L1925 1127L1923 1128L1922 1131L1924 1134L1921 1135L1921 1142L1919 1143L1917 1135L1913 1135L1912 1133L1911 1128L1910 1126L1913 1125L1915 1122L1916 1122L1917 1126L1918 1126L1919 1123L1919 1122L1922 1119L1926 1120L1926 1125ZM1897 1142L1893 1142L1887 1140L1886 1136L1887 1136L1886 1131L1881 1128L1882 1110L1887 1112L1889 1108L1891 1107L1892 1108L1893 1103L1890 1103L1888 1108L1885 1109L1883 1107L1883 1106L1886 1101L1893 1100L1896 1099L1900 1092L1906 1089L1905 1092L1905 1098L1903 1103L1903 1110L1905 1112L1908 1112L1909 1113L1908 1117L1905 1117L1904 1116L1902 1123L1899 1124L1900 1125L1896 1130L1897 1134L1895 1138L1897 1139L1897 1142ZM1906 1128L1908 1133L1908 1136L1904 1138L1900 1135L1899 1130L1903 1128L1905 1129L1906 1128ZM1914 1141L1917 1142L1918 1144L1916 1145L1915 1145L1910 1143L1911 1140L1913 1140L1914 1141ZM1907 1143L1906 1141L1909 1138L1907 1143ZM1925 1139L1922 1141L1921 1140L1922 1139L1923 1138L1925 1139ZM1927 1128L1926 1129L1926 1127L1926 1127L1927 1128ZM1905 1141L1903 1141L1903 1140L1905 1141ZM1901 1141L1898 1140L1898 1137L1900 1139L1901 1141ZM1906 1125L1905 1125L1905 1122L1907 1123L1906 1125ZM1911 1098L1909 1098L1911 1097L1912 1097L1911 1098ZM1951 1138L1947 1137L1947 1135L1948 1133L1951 1136L1951 1138ZM1988 1228L1986 1229L1982 1232L1981 1235L1978 1238L1971 1239L1970 1242L1969 1241L1965 1239L1961 1240L1958 1238L1950 1236L1949 1240L1948 1240L1947 1242L1940 1242L1929 1231L1927 1231L1924 1225L1925 1223L1922 1219L1921 1216L1923 1218L1925 1215L1930 1214L1936 1210L1944 1207L1943 1205L1945 1205L1947 1208L1950 1207L1950 1205L1953 1206L1954 1208L1960 1211L1964 1211L1964 1213L1962 1214L1966 1219L1970 1217L1969 1214L1974 1217L1977 1216L1976 1219L1979 1221L1980 1220L1986 1223L1988 1228ZM2140 1425L2135 1426L2134 1424L2132 1424L2129 1425L2127 1424L2129 1424L2129 1421L2136 1422L2146 1418L2139 1422L2140 1425ZM2127 1424L2129 1425L2134 1424L2135 1426L2139 1425L2140 1425L2139 1426L2137 1426L2134 1429L2129 1431L2129 1430L2124 1429L2123 1427L2123 1425L2127 1424ZM982 1562L987 1562L989 1563L994 1562L996 1564L1002 1565L1007 1570L1013 1570L1024 1577L1025 1577L1024 1576L1025 1576L1029 1578L1026 1579L1027 1580L1029 1579L1032 1581L1031 1582L1043 1584L1044 1585L1043 1588L1050 1589L1055 1592L1058 1593L1057 1595L1049 1597L1048 1596L1047 1597L1038 1596L1031 1597L1023 1597L1028 1592L1029 1591L1028 1589L1019 1588L1015 1585L1013 1579L1006 1579L998 1576L995 1573L990 1574L988 1571L987 1573L982 1572L979 1570L983 1569L982 1567L973 1567L966 1572L961 1573L960 1575L955 1577L955 1575L951 1576L957 1574L956 1570L960 1567L967 1564L982 1562ZM1023 1575L1021 1573L1024 1574L1023 1575ZM1020 1571L1017 1570L1018 1570L1020 1571ZM1014 1568L1016 1569L1017 1569L1016 1570L1014 1568ZM1021 1573L1020 1572L1020 1571L1021 1573ZM974 1579L970 1580L968 1579L970 1579L969 1577L970 1575L973 1576L974 1579ZM1936 1288L1939 1289L1940 1288L1944 1288L1946 1286L1948 1288L1953 1288L1953 1285L1957 1283L1956 1278L1962 1275L1963 1273L1964 1273L1967 1275L1973 1281L1978 1284L1984 1284L1987 1282L1989 1282L1988 1283L1989 1286L1991 1288L1990 1289L1994 1292L1991 1292L1990 1296L1988 1297L1987 1294L1980 1293L1978 1294L1977 1293L1971 1293L1969 1291L1968 1292L1965 1292L1963 1295L1960 1292L1958 1292L1957 1298L1961 1302L1963 1307L1973 1317L1973 1319L1976 1323L1976 1324L1969 1317L1964 1315L1960 1316L1959 1314L1952 1307L1951 1305L1955 1305L1950 1301L1949 1294L1945 1291L1943 1290L1940 1297L1939 1297L1936 1293L1936 1288ZM1967 1323L1971 1324L1967 1324L1967 1323ZM1972 1321L1967 1321L1964 1320L1972 1321ZM1968 1319L1965 1319L1965 1318L1968 1318L1968 1319ZM1948 1295L1947 1296L1944 1294L1946 1292L1948 1295ZM1952 1310L1951 1310L1949 1307L1952 1310ZM1954 1309L1954 1310L1953 1310L1953 1309L1954 1309ZM1945 1300L1943 1296L1943 1293L1945 1295L1945 1300ZM1984 1329L1985 1331L1978 1326L1970 1323L1972 1322L1977 1325L1977 1324L1978 1324L1984 1329ZM1720 1698L1723 1695L1725 1695L1726 1697L1730 1698L1731 1696L1733 1696L1733 1693L1736 1694L1736 1693L1737 1692L1738 1697L1739 1697L1744 1695L1749 1697L1750 1700L1754 1702L1757 1703L1762 1700L1768 1701L1772 1705L1773 1705L1773 1709L1774 1712L1775 1718L1772 1720L1768 1733L1770 1743L1772 1744L1772 1746L1772 1748L1771 1749L1768 1748L1768 1746L1767 1749L1759 1747L1754 1748L1760 1748L1751 1749L1747 1748L1746 1748L1749 1749L1741 1750L1725 1756L1724 1752L1726 1747L1725 1741L1722 1740L1721 1738L1714 1735L1717 1732L1717 1730L1715 1724L1718 1724L1720 1719L1717 1717L1718 1715L1723 1716L1723 1713L1720 1712L1721 1710L1722 1709L1721 1708L1721 1705L1719 1705L1718 1700L1720 1698ZM974 1704L974 1705L972 1704L971 1705L971 1709L973 1710L971 1712L971 1715L970 1716L971 1719L969 1716L968 1714L965 1713L967 1716L965 1715L963 1714L964 1712L963 1708L954 1704L953 1701L948 1697L948 1698L951 1701L949 1704L947 1701L944 1700L942 1698L942 1695L943 1692L941 1690L944 1687L951 1690L953 1689L957 1690L958 1692L961 1692L963 1691L964 1690L967 1696L972 1703L974 1704ZM2107 1882L2089 1885L2089 1888L2084 1893L2086 1899L2086 1907L2084 1916L2085 1919L2091 1924L2095 1925L2095 1923L2098 1922L2098 1936L2096 1934L2091 1935L2086 1929L2084 1926L2075 1923L2072 1917L2068 1921L2060 1920L2053 1917L2053 1913L2044 1915L2044 1912L2040 1909L2038 1911L2026 1911L2023 1913L2022 1910L2023 1908L2023 1903L2018 1895L2019 1887L2018 1873L2006 1873L2006 1869L1999 1870L1995 1872L1993 1880L1986 1880L1980 1881L1976 1881L1970 1873L1967 1866L1967 1862L1964 1859L1930 1858L1924 1860L1922 1858L1925 1857L1925 1851L1931 1846L1934 1848L1937 1847L1937 1845L1939 1845L1944 1843L1944 1845L1944 1848L1947 1849L1960 1838L1962 1830L1962 1822L1965 1818L1969 1812L1978 1805L1981 1780L1986 1767L1986 1757L1991 1751L1993 1749L1997 1749L2002 1752L2006 1755L2024 1759L2029 1753L2034 1753L2043 1750L2051 1750L2055 1747L2068 1749L2071 1748L2074 1749L2082 1756L2084 1757L2087 1755L2092 1756L2095 1754L2097 1754L2102 1760L2109 1765L2108 1770L2109 1771L2107 1775L2113 1779L2109 1783L2099 1792L2099 1795L2097 1799L2096 1814L2092 1817L2091 1822L2089 1824L2092 1831L2092 1838L2094 1845L2093 1849L2096 1857L2095 1860L2095 1863L2097 1866L2102 1871L2107 1882ZM1087 1681L1080 1683L1078 1687L1073 1691L1071 1694L1070 1702L1066 1708L1069 1707L1072 1709L1073 1713L1076 1716L1076 1718L1075 1725L1078 1726L1080 1729L1089 1730L1093 1729L1099 1730L1106 1739L1121 1737L1125 1738L1125 1741L1122 1747L1121 1755L1123 1761L1127 1766L1121 1772L1124 1772L1128 1776L1131 1788L1129 1788L1129 1784L1126 1779L1121 1783L1118 1780L1117 1782L1118 1783L1102 1783L1101 1789L1107 1789L1108 1791L1108 1794L1105 1793L1099 1794L1099 1801L1104 1805L1106 1812L1100 1842L1097 1838L1093 1838L1099 1827L1091 1822L1089 1822L1086 1823L1082 1822L1078 1824L1071 1824L1068 1823L1068 1818L1065 1817L1063 1812L1058 1810L1056 1806L1052 1802L1042 1799L1037 1796L1035 1798L1026 1796L1025 1794L1023 1792L1017 1790L1010 1784L1012 1782L1014 1782L1014 1776L1016 1775L1019 1775L1022 1773L1029 1761L1027 1761L1027 1759L1026 1761L1026 1757L1025 1758L1026 1756L1027 1753L1026 1747L1025 1745L1028 1742L1025 1738L1026 1734L1021 1728L1022 1723L1025 1724L1028 1720L1025 1715L1026 1713L1031 1719L1031 1720L1032 1720L1032 1717L1031 1714L1037 1710L1040 1706L1044 1705L1043 1702L1045 1697L1043 1698L1046 1693L1052 1688L1057 1689L1055 1691L1056 1692L1059 1686L1067 1686L1077 1680L1079 1677L1083 1675L1087 1676L1089 1679L1087 1681ZM2880 1580L2878 1578L2874 1579L2870 1575L2867 1575L2866 1569L2868 1566L2865 1565L2863 1565L2861 1564L2858 1564L2853 1560L2849 1562L2847 1565L2844 1567L2841 1566L2839 1569L2836 1566L2835 1568L2833 1566L2830 1569L2825 1566L2821 1570L2817 1569L2815 1572L2817 1576L2818 1583L2817 1584L2815 1583L2812 1583L2811 1577L2806 1580L2802 1580L2799 1577L2799 1574L2792 1573L2795 1564L2793 1563L2789 1561L2788 1557L2787 1554L2788 1551L2782 1551L2776 1554L2777 1550L2775 1546L2777 1543L2778 1539L2780 1538L2781 1535L2783 1535L2785 1533L2787 1532L2786 1530L2787 1528L2787 1523L2786 1513L2785 1512L2783 1513L2781 1507L2777 1502L2775 1502L2773 1506L2771 1504L2766 1503L2763 1503L2766 1499L2764 1496L2761 1498L2761 1496L2764 1494L2762 1494L2760 1492L2755 1494L2754 1496L2748 1495L2746 1493L2738 1500L2733 1501L2731 1504L2727 1506L2725 1510L2720 1511L2716 1511L2716 1509L2713 1507L2710 1508L2704 1507L2703 1505L2699 1505L2695 1507L2689 1516L2687 1514L2688 1508L2686 1507L2681 1510L2676 1510L2671 1510L2666 1507L2664 1509L2661 1507L2660 1509L2657 1505L2651 1505L2652 1501L2648 1502L2642 1498L2641 1494L2639 1494L2636 1495L2632 1490L2629 1489L2622 1485L2620 1481L2614 1481L2611 1485L2610 1483L2607 1480L2602 1479L2601 1476L2598 1474L2595 1474L2591 1469L2588 1470L2587 1462L2585 1459L2584 1456L2587 1455L2589 1458L2592 1456L2591 1448L2588 1444L2587 1438L2590 1434L2583 1430L2580 1423L2580 1420L2571 1419L2566 1417L2566 1415L2562 1416L2559 1413L2560 1409L2558 1406L2554 1405L2553 1402L2545 1401L2544 1400L2547 1398L2549 1398L2551 1396L2549 1394L2549 1392L2548 1386L2548 1383L2547 1382L2543 1380L2541 1380L2540 1382L2538 1381L2537 1378L2538 1376L2536 1373L2536 1370L2539 1368L2538 1365L2540 1362L2548 1359L2548 1357L2552 1357L2555 1355L2557 1359L2563 1357L2563 1358L2569 1349L2576 1350L2581 1349L2584 1345L2587 1342L2598 1338L2598 1336L2602 1336L2602 1327L2603 1326L2605 1325L2604 1322L2608 1321L2604 1308L2604 1301L2605 1299L2599 1297L2601 1295L2617 1290L2619 1292L2623 1292L2625 1293L2626 1289L2623 1288L2623 1287L2630 1263L2640 1267L2647 1267L2648 1269L2652 1266L2655 1265L2657 1262L2655 1253L2657 1247L2658 1245L2666 1243L2667 1241L2668 1236L2669 1235L2674 1235L2678 1234L2679 1236L2677 1238L2681 1241L2680 1243L2685 1246L2686 1248L2690 1251L2695 1251L2698 1254L2700 1253L2701 1255L2703 1256L2705 1262L2707 1266L2709 1267L2710 1273L2709 1277L2710 1280L2707 1285L2707 1288L2709 1292L2716 1294L2735 1296L2747 1304L2750 1305L2753 1305L2753 1308L2755 1310L2759 1319L2763 1324L2764 1327L2772 1326L2795 1329L2800 1327L2815 1329L2822 1334L2831 1336L2837 1340L2845 1338L2845 1341L2850 1342L2868 1332L2882 1330L2893 1330L2904 1326L2910 1318L2915 1316L2919 1313L2918 1310L2914 1304L2916 1297L2919 1294L2924 1294L2927 1297L2936 1299L2941 1295L2946 1289L2957 1289L2962 1284L2963 1281L2966 1277L2969 1275L2973 1276L2974 1272L2977 1273L2981 1271L2987 1271L2988 1270L2993 1272L2997 1272L2999 1271L2999 1268L2997 1264L2991 1257L2988 1255L2985 1252L2978 1252L2974 1257L2968 1253L2962 1254L2959 1256L2956 1253L2955 1249L2958 1248L2958 1243L2967 1224L2972 1227L2979 1228L2985 1223L2993 1220L2993 1217L2992 1215L3001 1196L3007 1190L3008 1188L3007 1180L3001 1179L3001 1176L3010 1168L3023 1165L3036 1164L3048 1170L3051 1169L3057 1172L3057 1175L3060 1177L3060 1179L3063 1183L3069 1204L3073 1210L3073 1215L3076 1218L3075 1221L3076 1224L3080 1228L3087 1227L3088 1229L3091 1231L3095 1230L3102 1238L3106 1238L3106 1242L3108 1246L3107 1251L3110 1256L3125 1256L3127 1252L3130 1250L3135 1250L3143 1246L3147 1248L3146 1251L3148 1256L3146 1258L3142 1262L3142 1264L3139 1274L3139 1277L3135 1282L3134 1286L3132 1288L3131 1293L3129 1295L3119 1290L3114 1295L3110 1297L3113 1308L3112 1313L3113 1318L3111 1324L3104 1327L3106 1328L3105 1329L3103 1327L3102 1324L3099 1323L3097 1330L3093 1331L3089 1336L3080 1337L3083 1342L3081 1345L3072 1343L3069 1339L3067 1340L3060 1351L3057 1352L3049 1357L3043 1364L3041 1365L3037 1364L3036 1366L3028 1368L3023 1371L3020 1375L3017 1376L3017 1378L3012 1379L3011 1377L3017 1374L3016 1373L3018 1371L3013 1371L3013 1369L3015 1368L3015 1365L3018 1364L3023 1356L3021 1354L3019 1352L3018 1350L3017 1352L3012 1351L3005 1360L2996 1364L2994 1366L2992 1371L2990 1373L2983 1375L2980 1373L2978 1374L2976 1380L2977 1383L2980 1386L2988 1387L2989 1388L2991 1392L2990 1393L2990 1397L2991 1399L2998 1399L2999 1397L3003 1393L3003 1393L3008 1391L3016 1395L3020 1396L3021 1395L3023 1396L3027 1396L3024 1400L3025 1402L3023 1403L3022 1402L3019 1402L3011 1406L3008 1406L3009 1408L3007 1409L3006 1412L3004 1413L3003 1411L3002 1411L3001 1412L3003 1414L2994 1422L2992 1428L2992 1429L2994 1429L3003 1435L3009 1450L3009 1454L3013 1457L3014 1459L3018 1462L3019 1464L3019 1465L3017 1465L3014 1464L3010 1463L3005 1461L3000 1463L3007 1462L3008 1464L3017 1470L3019 1475L3014 1476L3008 1481L3004 1481L3002 1482L3005 1482L3006 1484L3013 1482L3017 1486L3021 1487L3015 1491L3019 1490L3020 1491L3019 1495L3017 1494L3014 1495L3017 1497L3015 1498L3017 1498L3015 1501L3016 1505L3013 1506L3011 1504L3010 1508L3007 1508L3008 1509L3006 1513L3006 1515L3003 1518L3001 1523L2999 1524L2998 1521L2997 1522L2996 1522L2999 1527L2995 1530L2991 1529L2993 1531L2996 1531L2995 1535L2996 1537L2992 1537L2993 1539L2990 1539L2989 1542L2986 1543L2987 1544L2987 1546L2981 1546L2980 1547L2978 1547L2980 1548L2981 1550L2976 1554L2975 1554L2974 1557L2973 1556L2971 1557L2969 1557L2969 1559L2966 1560L2967 1561L2965 1562L2965 1564L2963 1564L2959 1566L2956 1565L2955 1567L2952 1566L2949 1568L2947 1566L2946 1569L2943 1568L2940 1569L2936 1565L2936 1562L2935 1562L2933 1565L2936 1568L2936 1572L2931 1574L2931 1572L2930 1575L2928 1575L2926 1577L2924 1575L2924 1577L2923 1577L2919 1576L2916 1579L2910 1580L2906 1583L2904 1582L2902 1586L2904 1587L2903 1589L2905 1590L2903 1593L2899 1592L2900 1591L2897 1586L2897 1584L2899 1580L2897 1579L2896 1578L2895 1579L2891 1581L2891 1579L2888 1578L2886 1575L2885 1575L2885 1578L2883 1578L2882 1579L2880 1580ZM2040 1601L2040 1641L2031 1641L2029 1643L2029 1647L2027 1651L2024 1653L2025 1657L2021 1661L2022 1665L2018 1671L2019 1672L2024 1672L2024 1674L2026 1683L2029 1686L2029 1690L2025 1689L2018 1693L2016 1697L2008 1706L2003 1708L1990 1710L1989 1711L1991 1713L1987 1718L1986 1719L1976 1720L1968 1724L1965 1721L1960 1725L1955 1725L1956 1722L1951 1714L1943 1708L1940 1703L1942 1700L1957 1699L1953 1696L1951 1693L1950 1688L1951 1681L1948 1674L1945 1669L1941 1668L1936 1662L1934 1655L1944 1640L1955 1628L1957 1597L1960 1592L1956 1588L1956 1586L1952 1580L1950 1564L1960 1559L2040 1601ZM2041 1713L2043 1717L2049 1718L2052 1722L2053 1726L2064 1733L2063 1735L2065 1739L2071 1743L2074 1749L2071 1748L2068 1749L2055 1747L2051 1750L2043 1750L2034 1753L2029 1753L2024 1759L2006 1755L2002 1752L1998 1749L1995 1749L1991 1751L1986 1756L1986 1765L1985 1764L1982 1765L1975 1763L1966 1765L1965 1772L1962 1777L1961 1771L1955 1765L1951 1761L1951 1759L1950 1756L1947 1754L1946 1747L1946 1741L1944 1740L1947 1737L1952 1728L1955 1725L1960 1725L1965 1721L1968 1724L1976 1720L1986 1719L1991 1713L1989 1711L1991 1709L2003 1708L2008 1706L2016 1697L2017 1693L2025 1689L2029 1690L2036 1701L2036 1706L2035 1708L2035 1711L2041 1713ZM1548 1628L1547 1628L1547 1626L1550 1626L1550 1626L1548 1628ZM1566 1648L1565 1649L1563 1649L1562 1645L1566 1648ZM1551 1629L1549 1629L1551 1628L1551 1629ZM1571 1635L1573 1636L1573 1637L1570 1637L1571 1635ZM1557 1650L1556 1650L1555 1648L1557 1648L1557 1650ZM1559 1631L1560 1632L1558 1632L1557 1633L1556 1631L1559 1631ZM1571 1631L1570 1629L1571 1629L1571 1631ZM1568 1647L1568 1645L1569 1645L1568 1647ZM473 1154L474 1155L477 1154L478 1157L478 1159L475 1162L478 1161L479 1155L483 1153L481 1161L480 1168L477 1170L473 1168L473 1167L476 1167L472 1164L469 1156L470 1153L473 1154ZM482 1169L484 1174L480 1175L485 1178L484 1180L486 1182L487 1182L487 1184L489 1184L489 1186L488 1187L486 1185L478 1176L477 1174L479 1173L475 1170L481 1169L482 1169ZM528 1211L545 1216L552 1228L560 1233L565 1243L566 1241L567 1245L564 1247L559 1245L549 1240L551 1236L552 1233L551 1236L545 1237L542 1235L544 1233L542 1232L540 1233L541 1230L538 1230L537 1230L536 1229L535 1230L534 1228L539 1226L535 1225L533 1223L531 1222L529 1223L528 1219L527 1220L525 1218L521 1219L521 1214L524 1213L525 1215L525 1212L522 1211L523 1213L519 1213L516 1210L518 1208L521 1207L528 1211ZM500 1123L499 1119L496 1119L495 1117L493 1115L484 1110L482 1110L481 1107L479 1106L480 1102L477 1101L478 1099L466 1078L466 1076L462 1071L457 1067L456 1063L451 1060L450 1054L445 1050L437 1053L437 1056L435 1056L434 1062L432 1062L426 1067L425 1067L424 1061L414 1050L413 1047L408 1044L409 1039L403 1039L400 1042L395 1039L395 1041L390 1039L390 816L396 817L400 817L408 820L419 830L427 835L433 837L439 838L447 843L446 839L441 836L441 834L444 833L441 831L443 826L444 826L445 825L447 826L449 821L455 821L456 815L458 815L461 820L458 827L463 824L468 822L471 816L476 816L474 814L475 814L477 813L478 814L486 808L489 808L491 804L493 802L495 801L498 803L501 803L503 800L505 803L504 806L492 816L481 819L477 826L472 828L466 839L468 841L467 838L473 839L474 838L475 837L473 836L473 832L481 826L482 822L484 821L487 822L487 824L488 821L489 822L490 828L495 818L499 814L509 809L511 807L511 809L508 811L509 814L511 813L516 807L517 803L523 798L520 797L520 795L518 793L519 790L520 789L528 797L534 814L539 821L543 824L546 824L548 822L547 815L548 811L549 811L552 806L550 805L554 801L556 802L556 812L559 815L555 822L557 824L565 823L568 819L570 811L579 811L585 812L590 816L599 824L611 827L619 833L628 837L639 839L638 835L642 835L650 838L656 844L660 851L659 854L652 854L651 856L649 858L648 861L646 864L649 866L661 869L676 870L687 866L690 867L699 862L704 869L710 870L711 877L713 873L714 872L717 877L720 881L721 883L720 885L718 886L715 885L727 903L723 894L723 889L724 888L725 889L728 891L727 886L727 885L724 881L723 874L720 869L720 866L722 864L722 861L731 858L733 856L736 856L736 853L741 850L743 846L741 844L735 848L734 852L731 851L727 854L724 853L723 854L723 857L717 857L713 854L717 845L726 843L738 836L743 839L746 850L749 854L751 853L751 855L753 855L753 858L755 860L761 860L765 858L772 865L777 869L781 868L784 870L795 866L811 869L816 867L813 862L814 860L821 869L825 872L828 869L828 865L823 862L819 864L818 864L815 858L816 858L814 852L815 851L818 853L822 851L821 847L825 849L826 848L830 855L834 855L836 853L833 861L835 860L836 857L840 855L836 874L839 881L843 879L842 883L845 882L846 884L846 887L842 889L840 887L838 888L837 886L836 887L841 894L842 897L843 896L840 889L844 890L846 889L847 881L845 872L843 868L845 861L849 859L851 860L853 860L861 849L866 845L864 844L863 837L861 834L859 840L855 841L854 840L854 837L859 831L857 830L857 825L864 823L862 826L863 828L866 824L865 823L865 821L864 820L860 822L857 821L854 816L852 818L840 811L834 800L835 796L837 791L840 789L841 789L840 787L841 785L837 787L835 782L836 768L839 763L843 766L844 765L846 760L842 759L842 757L848 747L854 745L857 752L863 752L862 756L870 765L871 774L870 780L876 787L880 794L880 797L882 796L884 800L881 802L877 799L875 803L879 803L880 805L871 815L877 815L881 819L886 816L888 816L886 819L893 820L896 821L893 822L891 827L889 825L888 826L893 831L895 838L894 849L898 855L901 848L903 834L907 827L909 827L917 836L920 839L922 851L921 855L919 855L918 852L917 854L917 863L918 868L925 878L926 883L934 875L936 867L940 860L943 843L945 841L947 841L951 841L949 839L951 832L946 828L945 810L948 811L957 810L963 814L974 815L976 816L976 817L975 819L972 820L977 823L978 827L983 827L986 829L987 830L980 837L986 838L987 840L987 844L981 849L978 848L974 850L978 858L980 856L979 863L986 872L987 876L987 878L985 886L984 888L981 888L978 894L974 898L970 899L967 903L965 904L960 895L958 894L955 888L952 887L949 890L950 891L951 889L954 890L958 896L962 907L961 908L957 906L955 908L949 905L946 899L944 899L939 900L933 900L933 904L940 908L940 910L929 926L925 929L920 929L913 921L902 914L901 914L901 916L890 914L886 914L890 917L890 915L901 918L910 929L926 931L930 932L930 935L927 941L919 956L912 960L908 958L909 961L906 959L904 959L902 956L900 957L901 961L898 961L900 965L898 967L896 969L894 968L892 970L881 966L880 964L878 965L874 964L866 959L863 957L864 963L867 964L866 961L878 967L875 970L882 967L887 971L890 973L893 976L893 981L892 983L886 987L880 986L876 986L877 989L880 990L881 991L880 993L877 992L874 992L872 997L875 1001L871 998L868 996L871 1000L869 1001L869 1003L866 1004L867 1006L864 1005L867 1009L861 1015L861 1018L859 1019L859 1022L855 1033L852 1035L854 1037L852 1046L852 1060L850 1064L857 1071L857 1079L859 1070L862 1070L868 1070L876 1097L874 1102L872 1104L875 1102L877 1102L876 1103L889 1098L894 1099L902 1103L912 1106L919 1113L925 1121L943 1128L948 1133L946 1137L949 1134L955 1134L961 1133L970 1135L976 1137L978 1142L976 1152L979 1159L978 1168L977 1172L984 1182L984 1184L982 1185L985 1185L993 1193L996 1199L991 1203L995 1200L999 1201L1002 1202L1007 1209L1003 1203L1003 1200L1005 1196L1007 1195L1010 1198L1011 1202L1013 1197L1010 1193L1016 1185L1013 1178L1013 1175L1011 1172L1009 1162L1011 1159L1009 1157L1010 1155L1008 1154L1009 1153L1006 1151L1003 1144L1015 1138L1022 1134L1032 1121L1035 1115L1034 1100L1031 1089L1028 1084L1015 1073L1015 1071L1016 1067L1022 1058L1021 1056L1023 1052L1024 1052L1027 1054L1025 1052L1027 1049L1027 1045L1024 1044L1025 1043L1023 1037L1025 1035L1022 1033L1024 1029L1021 1030L1018 1029L1023 1021L1023 1016L1025 1014L1020 1008L1019 998L1021 995L1026 992L1042 997L1043 999L1042 1000L1047 997L1050 999L1054 1002L1054 1000L1063 994L1071 1001L1073 1001L1074 1004L1072 1008L1075 1006L1078 1008L1080 1011L1078 1013L1081 1011L1084 1012L1081 1016L1084 1017L1083 1018L1086 1022L1093 1024L1097 1024L1100 1028L1103 1027L1104 1024L1105 1025L1106 1028L1104 1032L1102 1036L1103 1044L1100 1045L1093 1045L1094 1046L1103 1047L1104 1052L1103 1058L1107 1059L1105 1068L1104 1069L1102 1066L1101 1068L1098 1070L1102 1071L1107 1067L1113 1067L1116 1070L1118 1075L1116 1081L1110 1086L1116 1083L1118 1077L1120 1075L1121 1079L1119 1082L1122 1077L1123 1084L1124 1080L1133 1075L1136 1069L1139 1072L1140 1076L1141 1073L1140 1069L1141 1068L1141 1067L1142 1066L1143 1066L1143 1065L1146 1064L1144 1063L1143 1061L1144 1061L1145 1058L1146 1059L1145 1056L1150 1058L1146 1055L1146 1050L1147 1049L1150 1050L1148 1047L1151 1040L1153 1039L1156 1042L1152 1045L1157 1044L1158 1046L1158 1051L1159 1049L1162 1055L1161 1058L1162 1058L1162 1060L1165 1059L1166 1061L1164 1064L1160 1064L1168 1064L1167 1068L1170 1067L1171 1071L1165 1078L1168 1075L1169 1076L1174 1075L1172 1080L1167 1084L1175 1081L1177 1085L1179 1085L1181 1087L1180 1092L1175 1094L1181 1095L1181 1096L1180 1098L1184 1100L1187 1103L1186 1109L1179 1108L1176 1107L1177 1106L1175 1107L1183 1112L1180 1113L1181 1113L1186 1115L1183 1116L1183 1117L1186 1117L1187 1120L1185 1121L1188 1122L1189 1123L1193 1122L1194 1126L1195 1125L1197 1125L1196 1127L1198 1130L1194 1138L1198 1135L1202 1133L1203 1135L1206 1136L1202 1142L1207 1135L1210 1136L1212 1141L1216 1143L1218 1141L1220 1141L1222 1144L1226 1146L1223 1149L1219 1150L1216 1152L1214 1155L1211 1155L1205 1159L1202 1159L1199 1160L1199 1163L1196 1162L1199 1165L1197 1166L1197 1168L1202 1164L1207 1162L1213 1156L1221 1154L1217 1154L1216 1153L1218 1152L1226 1153L1229 1159L1225 1162L1227 1165L1232 1160L1235 1160L1236 1162L1239 1163L1241 1167L1242 1179L1237 1180L1243 1181L1242 1183L1240 1183L1243 1185L1243 1187L1230 1198L1225 1198L1220 1200L1215 1201L1208 1209L1199 1217L1192 1217L1183 1219L1181 1217L1173 1216L1168 1217L1161 1216L1158 1217L1147 1216L1135 1218L1131 1221L1126 1231L1117 1233L1118 1234L1111 1239L1103 1248L1090 1245L1102 1250L1100 1255L1093 1264L1087 1269L1081 1271L1070 1278L1065 1285L1063 1285L1060 1288L1057 1287L1060 1289L1060 1290L1046 1298L1035 1308L1032 1314L1012 1315L1008 1316L1011 1324L1010 1326L998 1331L987 1334L976 1341L973 1341L970 1339L969 1334L969 1332L975 1328L979 1315L974 1290L964 1283L965 1281L964 1279L960 1280L959 1273L954 1274L952 1272L951 1268L916 1247L905 1251L901 1251L899 1250L893 1250L891 1248L885 1251L880 1247L876 1247L875 1245L870 1242L866 1242L863 1244L859 1241L854 1240L852 1236L851 1232L848 1231L848 1236L572 1236L570 1235L569 1237L569 1234L568 1234L568 1232L571 1232L571 1230L570 1231L567 1231L568 1226L567 1229L565 1230L560 1227L560 1225L562 1227L564 1226L562 1226L561 1225L562 1219L561 1218L561 1220L560 1223L557 1224L555 1224L552 1221L549 1214L551 1211L551 1207L549 1213L545 1213L545 1211L544 1214L539 1213L536 1212L541 1210L535 1210L536 1208L535 1207L535 1204L534 1207L529 1207L523 1203L523 1200L526 1195L533 1194L527 1194L523 1197L521 1193L523 1189L521 1189L522 1186L528 1183L533 1188L528 1182L531 1177L530 1175L529 1178L525 1183L522 1185L519 1193L516 1187L520 1184L521 1180L517 1183L519 1174L516 1176L515 1170L509 1167L508 1164L510 1161L511 1161L511 1163L515 1166L519 1166L521 1168L518 1165L515 1165L513 1163L512 1160L515 1158L513 1157L510 1159L508 1162L507 1166L504 1169L501 1163L497 1162L497 1161L500 1154L504 1152L499 1153L496 1149L496 1145L504 1131L503 1131L502 1129L502 1133L500 1138L500 1123ZM702 477L704 480L705 481L706 485L706 493L703 494L700 494L696 495L692 494L688 490L685 496L682 496L679 491L668 495L667 493L668 489L678 482L683 481L689 474L694 472L696 472L702 477ZM695 504L704 506L702 511L691 517L693 520L697 519L698 521L698 532L693 535L688 536L680 540L678 540L668 531L669 527L667 518L668 514L677 509L688 505L695 504ZM644 539L645 542L637 549L642 558L641 559L637 560L641 567L639 571L635 574L630 576L629 585L628 587L625 587L622 584L620 580L622 565L621 564L618 566L616 569L615 575L612 577L614 583L610 592L608 593L605 584L604 585L603 593L605 596L605 599L601 604L596 605L592 591L590 597L588 599L586 599L581 597L576 601L575 600L574 598L575 595L574 592L571 593L576 582L584 579L589 570L595 565L596 560L609 542L620 538L626 541L627 541L628 539L632 540L633 538L630 536L630 534L632 531L635 531L638 532L644 539ZM717 596L721 596L723 598L720 606L721 606L725 602L728 603L730 605L731 611L731 607L733 606L732 600L735 596L741 598L744 601L745 610L741 631L739 635L730 641L728 641L722 638L715 640L712 639L714 637L712 636L705 643L696 645L691 652L683 657L675 660L670 661L665 660L662 658L657 653L656 651L657 649L672 639L683 637L689 631L689 628L684 632L678 633L674 630L670 634L663 636L662 634L661 628L665 622L661 624L660 621L658 629L655 628L656 632L655 635L650 639L647 634L645 634L643 640L639 637L635 632L630 632L625 630L624 628L627 620L639 619L647 614L649 611L649 610L636 615L630 615L628 613L630 609L632 608L642 605L645 605L650 603L637 603L633 601L635 598L634 594L638 590L652 591L650 590L642 588L642 585L644 580L650 577L655 577L658 579L659 586L662 590L668 588L673 590L681 601L679 605L685 606L687 614L689 617L695 616L709 618L711 617L711 611L702 604L701 601L705 597L706 594L703 589L701 589L698 586L697 582L701 576L707 566L709 564L712 563L715 567L714 574L715 580L718 585L719 589L716 594L716 596L717 596ZM655 725L663 722L664 723L665 717L667 713L669 711L672 711L680 715L687 721L686 725L681 733L683 734L687 729L687 732L689 732L692 727L698 722L698 719L694 716L693 713L693 711L700 711L709 720L710 723L710 725L712 726L718 753L722 756L723 753L727 750L727 748L723 739L718 706L719 704L721 703L719 701L720 699L723 700L729 704L730 701L735 704L742 711L746 718L751 745L756 758L756 764L754 772L755 774L758 778L760 783L764 787L769 791L770 786L780 797L784 798L784 802L789 801L790 805L791 811L790 815L787 814L785 810L784 814L778 810L774 814L775 817L774 819L771 818L767 815L766 815L770 822L769 829L771 825L776 821L778 820L780 822L780 827L781 828L782 829L781 834L771 839L765 840L756 836L754 838L749 836L748 836L750 832L739 830L737 828L736 823L733 822L730 829L726 834L716 836L711 841L705 843L689 846L687 847L671 849L668 847L664 841L663 829L657 827L644 826L635 822L629 811L629 803L634 801L654 796L674 799L684 797L679 792L662 785L640 788L637 787L624 787L616 777L622 771L641 764L640 763L640 761L647 760L644 759L632 762L621 764L618 761L619 759L621 758L623 755L616 756L611 754L610 752L610 745L614 739L618 736L615 730L619 723L627 714L654 698L658 701L659 709L659 716L655 725ZM603 672L605 668L608 669L609 675L615 667L620 666L625 667L631 672L645 689L646 694L646 696L635 702L610 722L605 734L602 736L598 737L596 756L594 760L585 764L584 762L583 762L578 768L572 773L569 773L566 769L563 760L560 755L547 745L542 745L542 740L544 738L544 736L550 725L550 716L554 713L554 711L552 709L552 707L562 684L561 682L558 679L553 663L585 656L601 666L604 667L603 672ZM1105 276L1188 276L1175 276L1156 294L1148 294L1145 299L1143 301L1134 303L1131 312L1113 324L1113 327L1115 327L1117 327L1143 311L1148 310L1152 311L1152 315L1145 325L1137 334L1133 341L1122 352L1114 364L1104 382L1103 383L1099 381L1093 372L1098 388L1097 391L1079 397L1081 399L1084 400L1091 397L1094 399L1092 404L1086 409L1089 411L1089 413L1086 418L1080 421L1076 422L1066 414L1059 411L1056 411L1053 414L1055 415L1065 418L1068 427L1066 432L1061 432L1058 434L1052 434L1045 437L1039 434L1031 432L1031 433L1037 437L1039 442L1044 446L1049 448L1053 447L1055 447L1055 456L1054 457L1048 457L1041 453L1026 456L1014 455L1021 462L1032 458L1037 459L1040 461L1042 465L1049 466L1056 473L1055 479L1051 482L1036 484L1045 489L1048 493L1044 498L1040 510L1036 510L1033 512L1030 513L1020 512L1019 532L1017 537L1015 539L1011 540L1001 542L994 541L983 532L987 539L985 542L979 542L982 546L985 546L989 543L993 545L998 549L1001 547L1005 547L1007 548L1007 556L1008 558L1012 561L1015 557L1017 556L1020 562L1020 566L1017 574L1005 585L992 591L990 591L990 589L992 583L990 579L988 577L983 578L980 572L977 571L975 568L977 574L978 579L966 580L961 579L958 570L957 583L949 586L943 584L939 580L935 574L933 583L926 580L925 574L925 582L916 581L915 565L914 571L915 581L912 579L904 578L905 563L914 552L919 550L926 549L932 547L928 540L926 540L924 538L922 533L919 523L920 520L922 517L925 515L930 514L936 518L944 535L950 539L953 539L960 538L964 535L971 522L974 510L966 527L961 532L955 530L951 533L949 532L947 530L947 521L945 513L954 500L958 501L955 497L951 498L952 483L950 494L944 504L938 505L941 493L936 500L931 503L927 503L924 501L925 489L932 471L938 468L943 467L950 464L961 467L967 471L970 467L976 467L978 466L982 460L976 464L969 462L959 461L956 459L954 455L956 453L957 453L962 456L964 456L958 447L947 423L940 420L936 413L934 397L935 389L937 385L948 388L959 389L963 391L973 405L983 422L990 426L993 427L997 425L999 423L993 423L990 422L988 419L973 394L970 385L975 382L990 378L999 373L1004 366L1016 357L1031 352L1029 350L1014 349L1013 347L1014 341L1017 333L1031 315L1020 322L1013 334L1011 336L1008 336L1005 349L1002 354L999 358L990 365L976 371L971 370L978 358L966 361L958 372L947 373L943 370L937 371L935 368L934 365L937 357L948 344L953 341L967 337L967 334L942 341L938 347L927 364L923 365L920 364L909 354L907 349L908 347L916 344L926 344L931 343L935 341L942 336L951 325L946 325L941 328L934 336L927 338L911 340L906 342L904 341L900 336L901 332L904 329L908 327L904 324L903 322L911 312L914 311L919 309L924 310L924 309L915 306L910 308L897 317L896 317L894 315L894 313L902 301L897 302L894 300L887 306L886 305L883 301L884 298L886 294L891 288L895 284L898 283L904 283L911 276L928 276L930 279L930 276L932 276L938 276L944 279L946 277L950 277L948 276L934 276L995 276L998 277L1005 286L1004 281L999 276L976 276L1105 276ZM845 519L848 521L853 520L864 520L867 522L869 525L867 527L865 534L862 535L840 534L837 528L838 523L845 519ZM865 637L865 644L864 651L855 652L852 651L847 646L841 645L839 641L838 640L837 641L836 638L834 638L834 634L836 630L838 629L839 624L840 621L843 617L851 613L856 615L861 622L865 633L865 637ZM800 678L808 685L823 680L828 682L830 688L828 690L825 693L824 692L824 693L824 695L826 694L827 698L822 701L816 709L816 713L821 710L824 710L827 713L826 716L829 719L829 724L834 721L836 726L835 731L832 734L834 738L832 743L834 745L834 750L831 751L828 755L824 756L818 755L817 749L815 751L818 762L813 766L808 764L803 752L794 739L790 737L788 734L785 735L783 734L780 728L776 725L773 718L774 712L778 708L781 709L787 720L795 719L796 712L798 714L799 714L798 708L795 706L795 704L797 702L800 704L802 704L796 699L794 701L791 701L785 696L785 694L787 691L790 690L795 695L794 691L790 687L790 683L795 681L800 683L801 681L798 681L798 680L800 678ZM951 931L955 926L959 932L965 934L968 938L979 945L983 955L981 960L987 958L990 959L991 958L992 958L994 962L993 962L997 965L990 972L980 968L976 967L975 962L970 960L969 956L964 959L963 964L957 969L954 975L948 979L945 979L942 967L934 968L931 970L928 969L931 962L937 957L936 947L939 924L942 917L944 915L948 918L949 922L948 925L949 926L951 931ZM823 579L823 584L825 594L824 599L824 604L821 608L826 612L827 622L823 618L821 622L821 628L823 632L822 634L819 631L820 636L813 638L808 638L807 636L804 639L797 637L795 631L795 630L799 629L793 625L793 622L797 620L802 613L808 612L808 611L801 611L788 615L785 614L774 618L772 615L777 607L779 603L781 603L787 608L790 607L787 607L785 602L786 599L783 598L782 597L781 594L784 589L781 589L779 586L782 579L787 581L789 584L789 588L799 600L801 601L803 600L800 597L799 593L805 592L798 590L796 588L796 587L800 585L792 580L792 576L796 572L802 572L803 572L808 579L811 579L810 572L813 569L818 574L822 576L823 579ZM766 442L768 443L771 447L773 454L773 461L774 462L774 465L776 463L776 459L780 455L783 455L790 462L789 469L791 470L796 468L800 473L804 481L803 485L802 488L802 494L804 496L809 506L810 509L808 516L800 519L797 517L793 513L792 505L789 500L787 500L779 496L773 497L772 494L773 491L763 494L761 497L757 496L752 492L751 490L750 486L751 482L753 481L762 484L764 483L765 480L764 479L760 478L766 473L765 471L758 470L761 464L758 460L756 461L752 469L750 468L753 458L751 456L745 457L744 450L746 443L746 442L752 442L763 440L766 442ZM881 335L887 353L893 363L894 369L901 375L905 372L908 374L909 378L908 389L911 395L918 398L916 391L914 389L913 384L915 380L919 379L923 382L924 393L921 398L928 402L930 410L927 428L931 427L934 424L937 425L938 426L940 433L944 426L950 444L947 448L939 454L933 460L930 460L929 466L924 476L921 474L921 472L920 465L922 457L920 459L918 463L917 476L920 479L920 483L919 486L914 480L913 480L914 490L912 500L910 500L909 499L900 479L899 482L905 501L904 501L899 494L895 493L893 494L896 497L897 500L894 502L886 500L881 498L873 490L872 487L873 485L881 483L873 479L867 479L864 471L868 471L861 466L858 460L860 457L867 452L872 451L873 449L875 444L881 442L887 439L878 439L875 436L872 435L861 444L859 442L861 438L859 438L856 438L849 444L847 440L843 437L843 431L855 423L856 419L847 424L841 423L835 413L832 396L842 400L854 401L854 396L857 393L854 392L848 396L846 396L844 391L840 391L837 389L836 386L837 383L839 382L844 383L838 371L839 363L841 361L843 361L845 363L848 363L850 366L851 370L861 371L858 368L854 366L852 359L845 354L847 343L850 340L855 341L862 337L866 338L867 337L868 333L866 330L861 330L858 328L858 321L867 320L870 321L878 328L881 335ZM857 559L862 559L868 566L868 570L865 580L870 572L877 572L882 570L887 570L893 574L895 577L894 579L886 577L886 579L891 580L907 586L908 588L906 590L897 592L887 589L886 589L887 592L890 592L893 595L897 596L902 601L903 604L905 604L907 607L907 611L904 616L907 616L911 620L912 619L911 614L914 612L918 618L923 616L925 619L927 614L932 619L938 622L940 623L941 621L939 619L940 617L944 615L946 616L950 613L954 612L961 606L968 609L978 605L987 608L988 609L989 612L997 613L999 616L997 619L1003 621L1005 628L1004 631L996 637L999 639L1003 637L1006 641L1005 643L1001 645L997 642L999 646L997 654L988 655L981 658L976 656L973 656L969 652L969 645L965 642L967 647L965 654L956 657L952 656L949 653L949 657L945 654L945 656L942 657L939 656L937 657L933 655L933 658L932 658L916 658L914 655L917 647L915 645L911 650L911 646L908 648L908 652L904 655L902 655L894 653L892 650L890 649L891 645L889 648L889 652L884 651L880 646L878 636L879 634L876 628L876 622L879 612L878 605L869 584L867 583L863 587L854 586L850 588L847 587L846 583L842 581L840 578L843 574L840 574L831 567L831 564L834 566L836 564L832 560L832 557L842 552L849 555L857 559ZM838 483L840 484L844 484L851 490L851 492L847 498L851 504L849 510L830 518L830 514L826 510L823 505L830 504L831 502L827 499L822 498L820 493L819 490L817 486L817 484L819 482L817 471L818 469L826 470L835 476L838 483ZM868 670L874 673L878 677L884 675L889 675L894 677L896 680L894 687L891 693L888 700L884 703L886 704L885 706L879 719L876 720L867 718L858 719L862 722L865 728L860 743L859 744L855 743L848 743L847 728L844 715L844 688L844 685L846 685L853 688L849 683L848 679L849 676L850 674L855 672L862 671L866 669L868 670ZM826 816L828 815L831 820L837 825L841 836L844 839L846 837L847 840L843 842L836 849L834 849L830 847L825 847L818 841L817 839L815 840L812 839L811 836L809 837L809 838L807 838L806 837L804 833L805 831L811 830L815 826L814 821L816 821L815 818L820 821L817 816L818 812L822 810L826 813L826 816ZM1189 1282L1191 1281L1190 1282L1189 1285L1193 1284L1195 1281L1193 1281L1197 1276L1198 1278L1202 1279L1201 1280L1202 1282L1198 1284L1193 1287L1187 1287L1185 1285L1185 1282L1186 1278L1191 1269L1194 1266L1196 1266L1197 1270L1195 1277L1189 1282ZM1129 1293L1126 1293L1125 1291L1126 1286L1122 1285L1122 1265L1117 1261L1111 1263L1110 1262L1109 1260L1108 1259L1100 1270L1099 1274L1098 1277L1097 1282L1093 1287L1093 1289L1091 1291L1090 1290L1089 1291L1087 1291L1085 1295L1053 1295L1064 1289L1068 1281L1079 1273L1087 1270L1095 1266L1105 1252L1112 1246L1118 1242L1134 1234L1146 1232L1152 1233L1157 1238L1158 1239L1155 1239L1158 1241L1157 1245L1154 1246L1152 1248L1147 1251L1141 1249L1139 1250L1136 1250L1133 1251L1136 1251L1141 1253L1144 1256L1150 1254L1150 1255L1153 1256L1151 1258L1151 1261L1147 1265L1152 1265L1151 1268L1155 1277L1161 1278L1162 1279L1159 1280L1163 1283L1165 1283L1167 1284L1173 1284L1172 1286L1175 1286L1180 1283L1182 1286L1185 1285L1186 1287L1187 1289L1185 1290L1190 1291L1167 1300L1164 1299L1164 1302L1162 1302L1160 1300L1159 1302L1158 1301L1157 1301L1157 1304L1151 1311L1148 1313L1147 1315L1145 1316L1143 1315L1141 1312L1140 1313L1139 1312L1138 1307L1141 1301L1139 1303L1139 1302L1144 1300L1145 1298L1143 1299L1143 1298L1151 1293L1156 1291L1156 1290L1157 1291L1156 1293L1159 1295L1158 1293L1159 1292L1166 1290L1154 1289L1153 1290L1151 1290L1152 1288L1157 1283L1155 1284L1154 1281L1154 1283L1152 1286L1141 1292L1139 1291L1140 1289L1138 1290L1139 1291L1136 1294L1135 1293L1131 1294L1131 1293L1129 1293ZM1245 1197L1244 1199L1240 1200L1240 1202L1242 1203L1242 1205L1233 1220L1232 1225L1232 1227L1238 1219L1238 1222L1241 1221L1245 1221L1239 1227L1241 1226L1239 1229L1242 1228L1243 1230L1246 1229L1247 1231L1248 1229L1246 1235L1248 1233L1250 1232L1255 1228L1256 1231L1257 1230L1260 1230L1264 1231L1264 1234L1258 1240L1261 1239L1260 1241L1263 1242L1262 1243L1259 1246L1264 1244L1270 1242L1269 1245L1264 1248L1264 1250L1261 1251L1264 1251L1261 1255L1262 1257L1264 1256L1267 1251L1271 1249L1268 1257L1269 1260L1272 1255L1273 1255L1273 1259L1271 1266L1269 1271L1267 1270L1264 1271L1264 1264L1260 1269L1259 1269L1258 1267L1261 1260L1260 1255L1258 1253L1255 1260L1254 1261L1255 1258L1253 1260L1251 1261L1247 1268L1242 1268L1241 1267L1241 1266L1245 1264L1248 1260L1252 1256L1246 1256L1246 1259L1244 1259L1239 1259L1241 1257L1241 1254L1232 1258L1217 1256L1217 1255L1209 1258L1207 1255L1207 1251L1217 1244L1208 1243L1212 1240L1211 1242L1213 1242L1216 1235L1220 1237L1219 1235L1220 1233L1218 1232L1218 1230L1220 1228L1222 1229L1221 1226L1226 1213L1228 1211L1227 1210L1229 1207L1230 1205L1232 1203L1233 1200L1240 1196L1243 1198L1243 1196L1245 1196L1245 1197ZM934 775L937 775L944 771L949 771L950 771L949 773L950 775L951 776L952 775L953 756L947 754L941 745L945 741L947 737L950 737L957 743L952 734L954 732L951 731L948 732L947 730L944 724L943 720L944 716L945 713L947 712L957 718L957 716L946 709L945 707L950 699L954 697L956 695L959 695L962 697L961 693L972 686L978 685L984 687L987 690L988 700L994 707L994 713L997 720L988 734L988 735L992 729L994 729L991 737L993 741L991 742L991 747L998 737L1001 738L999 733L1002 730L1004 734L1007 731L1010 735L1010 743L1014 748L1011 741L1013 733L1016 735L1019 735L1023 738L1025 738L1025 737L1017 732L1015 729L1017 724L1022 720L1031 720L1038 725L1043 725L1047 728L1049 732L1049 737L1045 744L1041 753L1046 745L1051 741L1056 742L1058 745L1057 749L1051 753L1048 754L1050 755L1053 755L1050 769L1052 765L1055 755L1059 754L1061 752L1063 753L1058 763L1063 757L1068 767L1067 759L1071 755L1074 757L1081 758L1087 763L1088 768L1085 772L1081 773L1074 781L1077 781L1080 775L1083 774L1086 776L1088 776L1092 772L1094 776L1092 782L1090 786L1084 789L1081 793L1083 794L1086 789L1087 791L1086 802L1091 787L1094 784L1100 780L1103 782L1108 783L1115 788L1116 791L1112 796L1107 798L1103 800L1099 804L1102 804L1105 801L1112 800L1113 801L1110 806L1113 807L1115 804L1118 802L1117 800L1119 796L1121 797L1126 805L1128 810L1128 814L1120 812L1116 816L1112 817L1107 820L1115 818L1121 821L1128 821L1133 825L1133 830L1124 829L1121 827L1118 829L1116 828L1110 831L1116 829L1122 832L1122 836L1121 840L1116 838L1113 840L1107 838L1111 841L1117 842L1121 847L1123 847L1128 849L1133 849L1130 853L1132 856L1131 860L1133 858L1133 861L1134 856L1138 854L1137 860L1135 865L1136 866L1141 860L1140 863L1141 864L1143 862L1145 862L1145 868L1146 870L1146 865L1149 861L1151 861L1152 862L1150 864L1150 867L1152 867L1154 866L1158 872L1160 871L1162 873L1159 875L1160 879L1153 879L1156 880L1156 881L1162 881L1162 880L1164 878L1170 882L1167 887L1163 892L1170 889L1176 890L1179 886L1180 887L1187 897L1185 899L1181 896L1179 897L1183 900L1184 903L1184 904L1181 905L1174 903L1176 905L1175 907L1180 912L1178 913L1174 912L1176 917L1173 922L1170 922L1168 921L1165 916L1166 920L1163 921L1167 922L1166 931L1164 939L1161 934L1159 934L1158 935L1157 933L1157 927L1154 934L1153 933L1149 926L1146 919L1148 914L1151 912L1156 905L1153 906L1150 911L1146 913L1142 913L1141 911L1143 908L1139 909L1135 906L1132 899L1130 897L1130 899L1129 900L1127 899L1128 902L1128 905L1121 901L1123 906L1128 912L1126 914L1122 914L1115 907L1113 908L1115 908L1118 911L1118 916L1121 918L1121 923L1124 921L1129 926L1127 929L1129 931L1130 935L1132 935L1133 941L1134 937L1138 940L1137 942L1138 943L1141 940L1145 944L1146 943L1147 946L1145 948L1148 948L1149 950L1148 953L1144 953L1147 955L1148 959L1153 959L1152 962L1154 962L1156 967L1154 967L1155 977L1153 977L1151 969L1148 965L1150 975L1149 977L1153 984L1151 985L1148 984L1150 989L1149 991L1138 980L1138 983L1136 982L1133 977L1134 981L1133 981L1130 976L1127 975L1121 966L1122 973L1115 966L1111 966L1111 967L1112 969L1119 979L1123 980L1123 982L1126 984L1130 989L1134 991L1137 998L1140 1000L1139 1002L1139 1006L1137 1007L1126 1001L1115 999L1109 995L1104 988L1098 988L1092 984L1089 982L1091 980L1087 982L1087 981L1080 973L1084 973L1086 970L1085 969L1083 967L1077 966L1078 963L1075 964L1073 960L1065 951L1067 947L1061 947L1059 950L1059 946L1055 945L1053 941L1051 942L1054 947L1053 949L1051 949L1048 949L1045 948L1043 948L1042 951L1039 951L1033 955L1022 952L1018 946L1018 943L1020 936L1026 932L1025 928L1027 926L1035 928L1042 931L1045 936L1044 939L1045 941L1046 937L1042 930L1048 930L1050 928L1055 928L1058 925L1060 925L1064 925L1063 918L1057 912L1056 909L1067 896L1070 895L1072 887L1076 884L1078 881L1073 867L1067 854L1067 852L1064 854L1062 852L1061 843L1059 843L1060 847L1057 847L1056 846L1053 840L1051 839L1053 837L1050 835L1053 833L1052 832L1048 837L1045 836L1044 837L1038 842L1034 843L1034 834L1036 833L1039 834L1041 833L1043 830L1042 826L1035 821L1035 818L1038 815L1035 815L1033 818L1029 816L1031 812L1030 810L1024 810L1022 799L1017 799L1009 788L1006 794L1011 797L1012 803L1012 805L1009 808L1005 809L993 804L984 802L983 803L988 806L991 810L992 812L991 814L984 807L977 810L969 805L961 807L946 802L942 805L937 801L935 795L936 792L933 794L929 794L929 796L924 796L922 798L916 793L912 790L908 783L905 774L913 774L922 777L929 775L921 769L909 767L902 760L900 746L903 739L901 736L901 731L906 718L908 707L912 700L913 697L923 686L936 681L949 683L950 687L940 700L934 715L933 719L937 729L937 740L938 747L940 752L950 765L946 769L941 771L934 775ZM1182 1235L1178 1235L1172 1234L1164 1230L1161 1226L1156 1224L1155 1223L1158 1222L1171 1225L1182 1232L1183 1234L1182 1235ZM1162 1274L1163 1273L1169 1275L1178 1274L1180 1275L1175 1278L1175 1281L1172 1281L1170 1280L1171 1279L1169 1278L1170 1277L1167 1279L1164 1277L1162 1275L1159 1275L1159 1272L1156 1271L1160 1265L1159 1269L1162 1274ZM980 983L980 986L979 990L970 1000L966 999L963 1001L963 999L961 994L966 985L970 985L973 984L980 983ZM1005 995L1007 999L1007 1004L1003 1012L1002 1013L1000 1010L997 1008L998 1001L1001 996L1005 995ZM1043 853L1048 855L1049 857L1049 871L1048 876L1042 880L1031 881L1029 879L1027 870L1029 863L1034 854L1036 853L1043 853ZM1005 688L1017 688L1028 694L1030 699L1032 700L1034 705L1037 708L1037 711L1039 715L1036 717L1022 714L1017 715L1009 719L1005 719L1001 716L998 703L994 702L992 699L992 696L993 694L991 688L992 684L996 684L1005 688ZM993 1177L980 1173L981 1170L989 1169L992 1174L993 1177ZM1012 1118L1011 1118L1012 1113L1013 1113L1013 1115L1012 1118ZM1011 1116L1008 1123L1007 1122L1008 1117L1005 1123L1002 1124L1005 1119L1001 1123L1000 1122L1005 1114L1004 1118L1005 1117L1007 1110L1010 1113L1011 1116ZM1000 1117L999 1117L999 1116L1002 1114L1004 1113L1004 1114L1000 1117ZM902 543L899 546L898 546L890 541L889 538L888 528L892 526L898 528L902 533L903 538L902 543ZM754 549L753 550L748 547L744 540L739 522L741 521L744 522L749 531L750 537L752 537L755 540L755 544L754 549ZM812 405L812 416L811 420L808 418L805 411L801 411L799 410L799 399L802 396L810 398L812 405ZM747 714L739 704L738 700L731 693L734 687L745 684L749 685L754 690L754 692L754 700L750 710L747 714ZM778 598L780 601L776 604L774 607L771 608L767 608L770 602L768 600L762 603L760 601L762 597L758 596L756 594L757 591L769 585L774 587L775 594L778 598ZM760 574L763 573L764 576L770 580L765 585L757 585L756 583L754 573L759 570L760 571L760 574ZM617 615L614 618L612 618L606 614L614 602L616 600L622 594L625 594L625 595L617 615ZM662 521L657 522L654 520L650 513L650 511L654 507L657 506L657 508L657 509L662 514L664 517L662 521ZM491 1148L491 1145L492 1145L491 1148ZM490 1190L489 1187L489 1187L490 1188L490 1190ZM498 1157L496 1159L494 1157L494 1159L493 1157L496 1154L498 1157ZM502 1170L495 1164L495 1162L501 1165L502 1169L502 1170ZM494 1143L498 1138L498 1140L497 1142L494 1143ZM514 1174L515 1181L513 1184L513 1177L511 1178L510 1177L508 1173L510 1168L514 1171L514 1174ZM539 1231L539 1232L538 1231L539 1231ZM558 1228L554 1225L556 1225L558 1228ZM534 1227L531 1225L531 1224L531 1223L533 1223L534 1227ZM548 1219L546 1216L547 1214L548 1215L549 1217L548 1219ZM511 1181L510 1182L509 1179L507 1176L510 1178L511 1181ZM521 1198L519 1197L519 1195L520 1194L521 1198ZM516 1183L516 1183L516 1176L518 1176L516 1183ZM508 1171L507 1171L507 1169L508 1167L508 1171ZM566 1240L565 1240L564 1238L566 1240ZM1202 1310L1199 1310L1203 1309L1202 1310ZM1190 1288L1189 1287L1191 1287L1190 1288ZM1181 1262L1182 1262L1180 1263L1181 1260L1185 1257L1186 1257L1181 1262ZM1155 1253L1154 1255L1153 1255L1153 1253L1155 1253ZM1155 1252L1154 1253L1155 1251L1155 1252ZM1132 1299L1131 1300L1132 1298L1132 1299ZM1064 1288L1060 1289L1063 1287L1065 1285L1064 1288ZM1063 1287L1061 1287L1063 1285L1064 1285L1063 1287ZM1090 1268L1089 1268L1091 1266L1090 1268ZM1245 1210L1244 1210L1244 1209L1245 1208L1245 1210ZM1254 1227L1252 1229L1251 1227L1252 1227L1254 1227ZM1259 1225L1260 1226L1257 1227L1257 1226L1259 1225ZM1258 1260L1257 1260L1258 1258L1259 1257L1258 1260ZM1152 992L1155 992L1156 994L1155 996L1152 995L1150 994L1152 992ZM1118 1041L1116 1040L1117 1038L1119 1034L1120 1034L1122 1038L1118 1041ZM1097 992L1092 991L1090 987L1088 985L1089 985L1096 988L1097 992L1097 992ZM1152 1018L1146 1013L1146 1012L1149 1011L1152 1011L1153 1013L1152 1018ZM1150 1007L1152 1009L1151 1010L1148 1007L1148 1005L1150 1007ZM1108 1064L1108 1066L1106 1066L1107 1063L1108 1062L1108 1064ZM1156 1038L1156 1039L1153 1038L1152 1035L1154 1035L1156 1038ZM1190 1120L1188 1120L1188 1119L1190 1119L1190 1120ZM1183 1093L1184 1095L1182 1095L1180 1093L1183 1093ZM1121 819L1118 818L1118 817L1120 815L1122 815L1122 816L1121 819ZM1173 886L1172 887L1171 886L1174 883L1176 883L1173 886ZM1009 601L1009 604L1006 605L1004 605L1003 603L1006 598L1010 592L1011 593L1012 594L1009 601ZM1001 1107L1001 1107L1001 1105L1001 1107ZM1003 1093L1002 1095L1002 1093L1003 1092L1003 1093ZM1006 1190L1004 1189L1007 1188L1006 1190ZM550 1220L550 1218L551 1220L550 1220ZM1064 867L1056 867L1054 866L1053 860L1056 859L1065 862L1066 867L1064 867ZM1021 972L1023 973L1025 977L1021 980L1015 973L1018 972L1021 972ZM855 609L852 607L851 601L853 600L855 598L855 599L857 607L855 609ZM999 1050L998 1050L1000 1048L1001 1048L999 1050ZM832 713L831 713L829 709L830 706L831 704L832 706L834 708L833 712L832 713ZM826 656L823 659L823 657L826 653L827 654L826 656ZM817 680L813 681L810 682L807 681L806 679L810 676L819 672L823 672L822 676L817 680ZM898 822L897 827L895 824L897 822L898 822ZM895 828L894 828L892 826L893 824L894 824L895 828ZM1060 991L1055 990L1054 989L1054 988L1060 990L1060 991ZM1051 852L1046 847L1047 843L1049 843L1052 848L1051 852ZM1015 1031L1013 1031L1014 1030L1016 1029L1018 1029L1017 1030L1015 1031ZM1010 856L1008 855L1008 853L1010 852L1011 853L1012 854L1010 856ZM1033 974L1031 973L1026 969L1029 967L1033 971L1033 974ZM1006 812L1006 814L1004 816L1000 816L1000 820L996 816L992 815L993 813L995 813L996 812L998 811L999 813L1004 811L1006 812ZM1020 814L1020 817L1014 820L1012 821L1012 819L1014 816L1017 815L1018 813L1020 814ZM1024 960L1023 961L1021 961L1021 960L1024 959L1024 960ZM969 906L971 906L969 908L969 907L968 905L969 906ZM1008 839L1006 838L1006 836L1008 833L1011 831L1012 828L1013 827L1013 824L1017 823L1018 826L1012 836L1008 839ZM1030 830L1028 830L1026 827L1027 823L1029 822L1033 824L1030 830ZM931 802L934 803L935 805L931 806L928 805L927 803L929 801L931 802ZM963 918L968 920L967 922L964 920L964 921L962 921L963 919L962 918L959 918L959 915L955 911L956 910L962 914L963 918ZM934 869L931 865L932 861L930 859L932 855L933 853L934 854L936 857L936 864L934 869ZM953 923L952 923L949 919L949 912L951 913L952 916L954 921L953 923ZM870 1007L868 1006L869 1006L870 1007ZM788 574L785 574L784 573L788 570L790 567L794 566L797 567L788 574ZM770 502L769 503L767 502L769 497L771 496L772 499L770 502ZM783 524L779 524L776 522L775 515L784 514L788 517L790 522L783 524ZM903 577L900 578L898 576L894 567L896 564L901 563L903 567L902 572L903 577ZM839 618L838 620L837 618L835 619L833 623L831 624L830 620L830 618L835 615L836 612L840 616L839 618ZM847 657L842 655L842 654L843 653L845 652L847 656L847 657ZM589 609L588 609L590 605L590 601L591 601L591 605L589 609ZM664 567L663 568L652 566L652 565L656 561L661 560L663 561L665 563L664 567ZM759 637L754 636L751 633L755 622L759 622L762 625L764 632L762 635L759 637ZM798 840L796 842L795 840L794 841L794 838L794 834L796 833L798 837L798 840ZM800 834L800 836L799 835L798 832L798 831L799 831L800 834ZM797 791L794 789L794 786L797 788L797 791ZM845 818L846 821L846 824L844 825L843 824L843 820L842 818L842 819L841 824L840 821L841 817L843 817L845 818ZM788 823L787 823L788 821L786 819L788 818L790 820L788 823ZM782 846L777 843L780 839L783 841L782 846ZM755 851L750 848L749 846L751 846L754 846L755 848L755 851ZM721 877L721 879L718 877L719 871L720 870L720 872L721 877ZM708 862L710 862L711 865L708 862ZM719 888L722 888L721 891L719 888ZM707 862L705 860L705 859L707 862ZM410 818L409 819L407 817L409 816L411 818L410 818ZM1886 1752L1888 1748L1890 1741L1898 1732L1901 1730L1902 1731L1905 1731L1906 1729L1910 1732L1911 1735L1912 1735L1915 1734L1916 1731L1919 1729L1918 1727L1920 1724L1922 1717L1924 1714L1928 1711L1929 1705L1932 1704L1933 1699L1937 1691L1940 1687L1946 1684L1946 1678L1945 1676L1942 1675L1941 1668L1945 1669L1948 1674L1951 1681L1950 1688L1951 1693L1953 1696L1957 1699L1942 1700L1940 1703L1943 1708L1951 1714L1956 1722L1950 1732L1947 1737L1944 1739L1946 1741L1946 1747L1947 1754L1951 1757L1951 1762L1961 1771L1962 1777L1961 1783L1957 1781L1949 1780L1946 1778L1933 1778L1932 1777L1916 1777L1913 1777L1913 1778L1900 1778L1898 1777L1899 1768L1897 1765L1898 1764L1896 1764L1896 1762L1897 1761L1896 1760L1897 1759L1895 1759L1894 1761L1890 1759L1889 1754L1887 1753L1887 1754L1886 1755L1886 1752ZM2801 1592L2799 1591L2797 1592L2795 1592L2795 1594L2791 1595L2789 1598L2784 1599L2780 1598L2778 1602L2777 1611L2774 1612L2775 1613L2776 1614L2777 1619L2784 1628L2787 1634L2788 1634L2789 1634L2788 1636L2786 1637L2786 1644L2782 1646L2782 1649L2786 1655L2791 1662L2791 1669L2794 1674L2796 1681L2792 1688L2788 1693L2787 1698L2786 1699L2785 1693L2787 1689L2787 1683L2789 1682L2786 1682L2787 1677L2786 1677L2787 1676L2786 1667L2782 1661L2782 1659L2781 1662L2781 1657L2779 1652L2780 1652L2778 1650L2777 1639L2776 1638L2777 1632L2774 1632L2772 1626L2768 1623L2769 1627L2768 1630L2764 1633L2762 1630L2763 1633L2758 1636L2754 1641L2753 1640L2753 1637L2752 1640L2749 1640L2749 1636L2747 1639L2747 1633L2744 1637L2742 1638L2746 1621L2742 1609L2742 1609L2741 1608L2740 1603L2739 1607L2737 1606L2735 1603L2738 1604L2740 1602L2736 1598L2737 1597L2736 1597L2732 1595L2731 1597L2730 1595L2731 1592L2729 1594L2728 1594L2729 1591L2727 1590L2727 1593L2724 1588L2722 1582L2723 1580L2726 1582L2726 1575L2727 1573L2730 1574L2732 1572L2731 1567L2732 1563L2734 1563L2734 1558L2733 1552L2741 1554L2747 1541L2746 1538L2751 1530L2750 1527L2751 1524L2762 1516L2767 1516L2771 1518L2769 1513L2773 1509L2773 1506L2776 1502L2781 1507L2783 1513L2785 1512L2786 1513L2787 1523L2787 1528L2786 1530L2787 1532L2785 1533L2783 1535L2781 1535L2780 1538L2778 1539L2777 1543L2776 1544L2775 1547L2777 1550L2776 1554L2782 1551L2788 1551L2787 1554L2788 1557L2789 1561L2793 1563L2795 1564L2792 1573L2799 1574L2799 1577L2802 1580L2806 1580L2811 1577L2811 1580L2808 1582L2805 1585L2806 1587L2802 1588L2801 1592ZM2782 1690L2783 1692L2782 1691L2781 1690L2782 1690ZM2782 1700L2782 1699L2783 1699L2782 1700ZM2785 1680L2785 1678L2785 1679L2786 1680L2785 1680ZM2786 1682L2785 1684L2784 1682L2784 1681L2786 1682ZM2784 1673L2785 1674L2783 1676L2783 1672L2784 1673ZM2745 1638L2744 1639L2744 1638L2745 1636L2746 1636L2745 1638ZM2776 1635L2775 1635L2775 1633L2776 1635ZM2737 1610L2735 1608L2736 1608L2737 1608L2737 1610ZM2735 1597L2735 1598L2734 1597L2734 1596L2735 1597ZM2737 1601L2739 1602L2738 1603L2736 1601L2737 1601ZM2785 1690L2785 1690L2785 1688L2785 1690ZM2781 1675L2780 1676L2779 1676L2781 1675ZM2783 1668L2783 1670L2783 1667L2783 1668ZM2748 1640L2747 1640L2748 1639L2748 1640ZM2730 1597L2729 1596L2729 1595L2730 1597ZM1809 1689L1805 1690L1797 1688L1794 1690L1790 1689L1772 1689L1771 1693L1772 1695L1773 1705L1772 1705L1768 1701L1762 1700L1757 1703L1753 1702L1750 1700L1749 1697L1745 1695L1745 1689L1747 1685L1747 1681L1753 1678L1756 1676L1755 1672L1758 1671L1757 1668L1758 1666L1761 1665L1765 1667L1767 1666L1768 1662L1770 1662L1771 1659L1774 1656L1779 1657L1780 1654L1790 1650L1792 1648L1798 1648L1802 1649L1802 1653L1804 1656L1804 1659L1806 1662L1812 1665L1810 1665L1810 1668L1816 1673L1821 1672L1822 1674L1821 1676L1824 1680L1820 1685L1814 1685L1809 1689ZM2080 1337L2075 1337L2072 1335L2066 1337L2063 1340L2061 1340L2061 1345L2059 1346L2053 1347L2050 1345L2048 1345L2045 1342L2029 1345L2030 1340L2028 1336L2023 1332L2025 1330L2025 1329L2025 1325L2027 1324L2030 1320L2026 1317L2024 1312L2024 1309L2026 1308L2027 1306L2030 1308L2029 1310L2029 1311L2032 1311L2055 1314L2062 1309L2071 1307L2074 1309L2079 1309L2082 1312L2086 1313L2085 1317L2081 1317L2079 1320L2079 1326L2075 1330L2077 1332L2080 1337ZM1131 1788L1137 1792L1139 1792L1143 1790L1145 1793L1149 1789L1158 1785L1160 1781L1166 1778L1166 1776L1160 1775L1158 1764L1153 1760L1152 1757L1154 1759L1158 1759L1160 1761L1167 1761L1171 1764L1173 1760L1175 1759L1178 1759L1184 1757L1187 1755L1190 1755L1194 1751L1193 1748L1193 1748L1199 1748L1200 1749L1199 1755L1203 1756L1203 1758L1205 1761L1201 1764L1200 1773L1201 1776L1202 1777L1203 1783L1211 1788L1215 1787L1217 1784L1220 1785L1220 1784L1224 1783L1226 1781L1229 1780L1232 1781L1235 1781L1240 1781L1241 1780L1239 1777L1240 1775L1243 1776L1250 1774L1253 1777L1259 1779L1262 1776L1265 1777L1267 1777L1268 1778L1270 1778L1273 1776L1277 1768L1285 1757L1288 1759L1293 1779L1295 1782L1300 1783L1301 1788L1297 1792L1292 1798L1287 1801L1280 1814L1273 1816L1281 1816L1291 1809L1293 1818L1296 1820L1300 1818L1303 1819L1307 1817L1304 1827L1305 1825L1308 1819L1310 1818L1313 1815L1315 1816L1316 1815L1315 1814L1315 1811L1319 1807L1324 1807L1326 1808L1326 1806L1327 1806L1345 1814L1347 1817L1349 1815L1353 1817L1352 1818L1353 1817L1355 1821L1352 1823L1353 1824L1356 1822L1356 1824L1354 1826L1353 1832L1356 1829L1358 1825L1359 1825L1358 1828L1361 1826L1365 1825L1366 1824L1371 1825L1378 1828L1381 1827L1385 1829L1395 1828L1400 1829L1415 1837L1419 1842L1424 1846L1427 1847L1428 1849L1434 1851L1445 1851L1446 1853L1452 1870L1452 1880L1450 1884L1448 1890L1444 1896L1442 1897L1441 1897L1441 1899L1436 1905L1431 1909L1427 1915L1426 1913L1423 1922L1418 1930L1415 1931L1415 1929L1413 1927L1411 1929L1412 1930L1409 1937L1410 1937L1410 1942L1411 1942L1409 1948L1411 1961L1408 1974L1408 1980L1404 1986L1402 2000L1400 2001L1396 2010L1392 2014L1390 2017L1390 2020L1390 2026L1383 2029L1380 2032L1381 2034L1380 2036L1370 2036L1368 2033L1368 2036L1361 2038L1360 2037L1363 2037L1361 2035L1354 2037L1353 2039L1354 2039L1347 2043L1345 2045L1340 2045L1331 2050L1320 2059L1321 2060L1318 2063L1318 2062L1316 2061L1315 2063L1313 2062L1313 2064L1316 2065L1313 2068L1314 2069L1314 2071L1313 2072L1314 2083L1314 2093L1312 2098L1305 2104L1300 2112L1297 2120L1293 2127L1288 2132L1280 2139L1279 2136L1281 2136L1283 2135L1287 2132L1288 2128L1290 2127L1291 2125L1293 2123L1293 2120L1294 2120L1294 2118L1290 2119L1287 2115L1288 2119L1287 2123L1286 2123L1285 2128L1280 2131L1278 2137L1279 2140L1273 2152L1266 2159L1265 2158L1265 2151L1269 2147L1264 2143L1262 2139L1258 2136L1254 2132L1248 2130L1244 2125L1240 2127L1240 2124L1232 2116L1229 2116L1228 2118L1224 2117L1232 2108L1241 2096L1243 2096L1243 2094L1249 2090L1252 2087L1257 2085L1262 2082L1263 2073L1261 2066L1258 2064L1256 2065L1254 2065L1258 2048L1254 2045L1249 2047L1246 2047L1244 2033L1242 2029L1238 2028L1236 2026L1234 2028L1231 2029L1220 2027L1222 2015L1218 2006L1221 2004L1219 2001L1223 1994L1222 1993L1225 1985L1222 1978L1220 1978L1216 1975L1215 1969L1217 1965L1198 1965L1198 1957L1194 1953L1197 1953L1195 1939L1189 1936L1182 1937L1179 1933L1172 1931L1169 1928L1167 1928L1163 1926L1156 1925L1155 1923L1150 1921L1146 1913L1147 1911L1146 1906L1147 1902L1146 1898L1134 1899L1126 1904L1123 1907L1119 1908L1117 1910L1114 1912L1108 1910L1100 1910L1097 1911L1095 1910L1094 1911L1094 1899L1095 1895L1088 1900L1079 1901L1076 1896L1068 1895L1070 1890L1064 1884L1062 1880L1063 1878L1060 1876L1060 1874L1063 1873L1062 1869L1069 1865L1068 1861L1070 1856L1071 1851L1082 1845L1090 1844L1092 1842L1096 1842L1098 1843L1100 1843L1106 1812L1104 1805L1099 1801L1099 1794L1105 1793L1108 1794L1108 1791L1107 1789L1101 1789L1102 1783L1118 1783L1117 1782L1118 1780L1121 1783L1126 1779L1129 1784L1129 1788L1131 1788ZM1992 1316L1990 1316L1990 1319L1989 1318L1987 1320L1986 1322L1985 1323L1985 1328L1985 1329L1976 1324L1976 1323L1973 1319L1973 1317L1963 1307L1961 1302L1957 1298L1958 1292L1960 1292L1962 1294L1963 1295L1965 1292L1968 1292L1969 1291L1971 1293L1977 1293L1978 1294L1980 1293L1987 1294L1988 1297L1993 1297L1991 1304L1996 1309L1992 1310L1995 1314L1995 1315L1992 1316ZM2716 1511L2716 1513L2717 1514L2720 1514L2721 1516L2720 1518L2721 1521L2707 1522L2703 1521L2698 1523L2693 1521L2691 1521L2689 1520L2687 1517L2695 1507L2699 1505L2703 1505L2704 1507L2710 1508L2713 1507L2716 1509L2716 1511ZM1816 1738L1818 1737L1815 1730L1816 1730L1816 1709L1814 1706L1813 1700L1808 1696L1808 1692L1809 1689L1814 1685L1820 1685L1824 1681L1824 1677L1828 1675L1836 1682L1835 1685L1837 1689L1838 1693L1838 1695L1836 1697L1836 1698L1836 1700L1834 1701L1831 1705L1830 1709L1828 1709L1827 1736L1816 1738ZM908 1619L909 1617L912 1617L915 1612L917 1612L916 1613L919 1613L919 1615L917 1621L918 1622L916 1633L913 1635L911 1639L908 1639L908 1619ZM1842 1199L1844 1200L1845 1198L1846 1198L1848 1197L1848 1199L1850 1198L1852 1201L1855 1201L1858 1203L1856 1208L1857 1209L1860 1209L1863 1214L1864 1216L1861 1219L1860 1218L1857 1222L1859 1226L1858 1228L1855 1228L1853 1226L1849 1224L1848 1222L1849 1219L1845 1222L1842 1222L1842 1217L1840 1216L1837 1216L1836 1213L1833 1213L1831 1209L1828 1210L1826 1207L1825 1204L1832 1200L1833 1199L1834 1201L1836 1201L1839 1202L1842 1199ZM2118 1187L2111 1188L2108 1191L2105 1196L2106 1200L2105 1201L2102 1198L2093 1199L2091 1195L2087 1198L2086 1197L2082 1195L2079 1196L2077 1198L2077 1196L2073 1196L2071 1193L2058 1190L2044 1191L2040 1196L2037 1195L2036 1197L2035 1194L2037 1188L2032 1184L2034 1181L2038 1178L2039 1177L2035 1157L2042 1157L2043 1158L2048 1156L2049 1153L2050 1154L2055 1151L2055 1153L2057 1154L2058 1152L2056 1151L2056 1148L2059 1140L2062 1139L2063 1136L2066 1136L2068 1134L2065 1133L2066 1127L2071 1124L2076 1125L2076 1123L2080 1119L2083 1120L2086 1119L2088 1122L2090 1121L2093 1122L2095 1127L2099 1124L2105 1125L2109 1129L2108 1134L2110 1138L2108 1142L2112 1145L2111 1147L2114 1153L2118 1155L2118 1159L2122 1160L2124 1161L2125 1164L2127 1166L2127 1167L2121 1171L2114 1169L2113 1172L2116 1177L2116 1184L2118 1187ZM1205 1668L1204 1668L1204 1666L1206 1667L1205 1668ZM2691 1573L2689 1563L2689 1562L2687 1561L2687 1559L2686 1556L2687 1550L2681 1547L2680 1546L2681 1543L2683 1543L2685 1540L2688 1540L2690 1539L2688 1536L2685 1536L2681 1532L2684 1526L2684 1524L2688 1528L2690 1528L2689 1526L2690 1526L2692 1529L2694 1531L2695 1531L2697 1528L2698 1531L2698 1538L2704 1540L2721 1540L2725 1542L2724 1543L2722 1543L2721 1548L2720 1549L2719 1551L2714 1552L2712 1555L2713 1562L2714 1561L2716 1564L2718 1563L2719 1556L2722 1556L2725 1567L2726 1582L2723 1580L2722 1581L2723 1587L2721 1583L2719 1571L2718 1571L2715 1565L2712 1567L2709 1568L2706 1563L2706 1557L2706 1559L2703 1559L2706 1561L2706 1562L2705 1563L2706 1565L2704 1566L2706 1570L2702 1576L2701 1576L2702 1573L2700 1574L2699 1573L2700 1569L2699 1570L2698 1575L2696 1577L2695 1571L2695 1575L2694 1577L2692 1577L2691 1573ZM2712 1573L2710 1573L2711 1569L2712 1570L2712 1573ZM2716 1570L2714 1569L2715 1568L2716 1570ZM2708 1573L2705 1574L2707 1571L2705 1565L2707 1566L2709 1569L2708 1573ZM2720 1580L2719 1579L2719 1577L2720 1580ZM2306 1532L2306 1533L2305 1531L2305 1528L2306 1528L2306 1532ZM1023 1550L1022 1551L1023 1551L1024 1550L1025 1554L1024 1556L1022 1555L1020 1550L1023 1550ZM1028 1532L1026 1530L1028 1529L1028 1524L1025 1521L1021 1520L1025 1520L1029 1525L1030 1527L1028 1528L1028 1532ZM1070 1583L1068 1585L1066 1586L1063 1586L1063 1584L1066 1583L1068 1583L1069 1582L1070 1583ZM1023 1545L1023 1548L1020 1550L1019 1547L1016 1547L1016 1546L1017 1546L1018 1545L1017 1544L1018 1539L1023 1545ZM1015 1522L1021 1522L1021 1523L1013 1525L1010 1523L1012 1524L1014 1523L1014 1522L1015 1522ZM1027 1542L1025 1542L1025 1541L1027 1541L1027 1542ZM1059 1567L1057 1566L1057 1565L1059 1567ZM1056 1552L1054 1553L1055 1552L1056 1552ZM1058 1572L1061 1568L1060 1567L1062 1566L1062 1569L1058 1572ZM1033 1536L1039 1540L1038 1546L1037 1544L1038 1544L1038 1540L1036 1538L1032 1537L1033 1535L1033 1536ZM1043 1559L1040 1557L1040 1556L1043 1559ZM1052 1565L1048 1562L1049 1561L1047 1557L1052 1565ZM1047 1550L1045 1551L1046 1550L1044 1547L1043 1545L1043 1545L1047 1550ZM1070 1570L1072 1571L1068 1570L1070 1570ZM2248 1367L2248 1367L2250 1366L2252 1368L2255 1369L2258 1369L2258 1371L2260 1373L2261 1377L2256 1376L2251 1373L2248 1367ZM2289 1383L2286 1383L2280 1378L2283 1376L2281 1373L2283 1371L2280 1367L2275 1369L2265 1377L2264 1373L2266 1373L2264 1371L2265 1369L2262 1368L2256 1363L2259 1363L2260 1360L2256 1357L2254 1355L2256 1352L2254 1350L2251 1349L2252 1348L2250 1346L2252 1344L2257 1345L2259 1347L2265 1349L2267 1346L2262 1341L2264 1338L2266 1339L2267 1339L2273 1346L2278 1347L2281 1344L2284 1342L2286 1338L2287 1339L2295 1352L2298 1355L2302 1356L2304 1359L2299 1359L2296 1360L2293 1368L2294 1371L2292 1375L2290 1374L2289 1378L2289 1383ZM1895 1262L1896 1259L1895 1258L1898 1258L1902 1261L1902 1262L1904 1261L1904 1258L1909 1259L1910 1260L1917 1258L1922 1257L1922 1256L1925 1257L1927 1256L1930 1259L1931 1257L1929 1256L1930 1253L1928 1250L1928 1249L1934 1246L1935 1243L1937 1243L1938 1240L1940 1242L1947 1242L1948 1240L1949 1240L1950 1236L1958 1238L1961 1240L1965 1239L1969 1241L1969 1243L1969 1246L1971 1251L1970 1254L1971 1256L1968 1256L1966 1255L1964 1256L1967 1258L1964 1260L1965 1266L1960 1268L1960 1271L1949 1272L1945 1275L1925 1271L1922 1267L1922 1265L1918 1266L1912 1267L1910 1269L1905 1268L1903 1266L1901 1268L1896 1265L1895 1262ZM2248 1367L2243 1362L2239 1363L2237 1361L2236 1357L2237 1353L2234 1348L2248 1347L2250 1346L2252 1348L2251 1349L2254 1350L2256 1352L2254 1354L2255 1356L2260 1360L2259 1363L2256 1363L2262 1368L2265 1369L2264 1371L2266 1373L2264 1373L2265 1377L2261 1377L2260 1373L2258 1371L2258 1369L2255 1369L2252 1368L2250 1366L2248 1367ZM1183 1627L1181 1627L1183 1626L1183 1627ZM1817 1330L1814 1330L1814 1329L1816 1328L1817 1329L1817 1330ZM1886 1402L1886 1403L1882 1407L1884 1409L1882 1416L1884 1423L1882 1429L1875 1437L1875 1440L1877 1447L1881 1449L1883 1456L1890 1461L1895 1483L1893 1484L1898 1495L1899 1511L1897 1516L1899 1524L1895 1527L1894 1529L1900 1538L1903 1546L1904 1547L1907 1547L1915 1549L1920 1558L1875 1586L1858 1601L1833 1607L1831 1605L1833 1602L1831 1597L1824 1595L1822 1593L1818 1592L1816 1590L1812 1587L1811 1584L1750 1540L1713 1516L1713 1500L1728 1490L1734 1490L1735 1487L1746 1486L1750 1480L1760 1475L1763 1474L1764 1473L1762 1471L1762 1466L1770 1464L1771 1461L1788 1461L1788 1458L1789 1456L1786 1453L1783 1446L1782 1429L1778 1425L1783 1424L1789 1419L1796 1415L1800 1416L1803 1412L1813 1407L1826 1406L1830 1404L1835 1404L1838 1403L1848 1403L1853 1406L1861 1403L1865 1400L1869 1402L1872 1402L1872 1400L1879 1403L1886 1402ZM1993 1338L1993 1334L1997 1328L1998 1330L2001 1329L2005 1333L2006 1337L2005 1343L2005 1346L2007 1351L2010 1351L2010 1355L2010 1356L2008 1357L2007 1361L2003 1363L2004 1365L2002 1367L2000 1367L1999 1362L1995 1360L1993 1358L1995 1358L1993 1354L1996 1339L1993 1338ZM2465 1397L2471 1397L2473 1399L2477 1398L2481 1402L2489 1397L2493 1400L2495 1394L2502 1394L2502 1390L2506 1384L2509 1383L2513 1385L2513 1390L2516 1390L2514 1400L2517 1405L2527 1401L2529 1398L2534 1395L2537 1396L2537 1398L2543 1396L2547 1396L2549 1398L2547 1398L2544 1399L2545 1401L2540 1403L2538 1403L2526 1403L2522 1405L2515 1409L2512 1413L2514 1416L2516 1424L2510 1432L2511 1434L2511 1437L2507 1439L2499 1438L2499 1439L2501 1443L2503 1447L2499 1449L2496 1449L2494 1453L2492 1457L2493 1463L2490 1466L2488 1466L2486 1464L2482 1464L2476 1468L2477 1470L2473 1471L2469 1470L2464 1475L2462 1484L2463 1486L2462 1487L2451 1490L2444 1491L2441 1492L2436 1491L2425 1492L2408 1487L2418 1475L2417 1469L2408 1468L2408 1459L2406 1449L2409 1444L2405 1442L2405 1437L2406 1434L2409 1434L2407 1432L2411 1428L2411 1423L2413 1418L2416 1421L2420 1421L2423 1424L2427 1423L2431 1420L2431 1416L2440 1414L2445 1409L2448 1400L2451 1398L2456 1398L2458 1394L2465 1397ZM2570 1425L2568 1418L2574 1420L2578 1420L2570 1425Z","a":"M473 1112L471 1112L471 1108L472 1107L474 1110L474 1111L473 1112ZM472 1117L470 1114L471 1113L473 1113L474 1115L472 1117ZM457 1080L455 1080L453 1079L455 1078L457 1080ZM500 1123L499 1127L500 1133L498 1138L494 1143L492 1142L490 1136L493 1133L491 1132L491 1126L489 1121L490 1119L482 1123L481 1129L479 1129L478 1125L482 1118L484 1117L481 1117L478 1113L476 1110L475 1109L475 1107L472 1105L472 1102L465 1100L466 1097L464 1091L464 1090L469 1092L465 1087L465 1087L468 1087L464 1086L463 1087L460 1083L460 1079L461 1074L458 1080L452 1076L449 1068L446 1057L445 1059L446 1061L445 1061L449 1080L447 1079L444 1076L441 1077L441 1073L440 1069L442 1067L440 1068L438 1064L439 1069L438 1070L434 1066L430 1065L431 1066L429 1068L434 1069L436 1071L435 1073L438 1073L439 1076L439 1077L435 1078L434 1080L425 1073L420 1066L415 1063L415 1062L402 1055L405 1051L405 1046L407 1048L407 1053L408 1049L410 1049L408 1048L406 1045L401 1049L396 1051L392 1050L386 1047L387 1045L386 1043L386 1045L383 1046L371 1043L359 1045L359 1044L358 1042L354 1041L351 1039L353 1032L348 1038L341 1036L343 1032L339 1032L338 1030L334 1031L336 1029L334 1028L334 1025L334 1024L337 1023L336 1022L334 1023L330 1026L328 1025L326 1027L324 1025L322 1027L320 1026L322 1021L320 1023L317 1024L316 1025L318 1025L317 1028L314 1029L317 1031L317 1033L314 1036L319 1034L320 1036L318 1038L318 1042L316 1046L312 1046L309 1045L307 1045L306 1043L304 1050L303 1047L302 1050L300 1050L300 1052L298 1054L294 1054L291 1060L288 1059L288 1061L283 1061L281 1060L281 1058L286 1055L290 1050L285 1052L282 1051L281 1050L286 1040L286 1031L296 1025L299 1027L304 1026L309 1028L299 1022L303 1018L307 1015L306 1015L303 1015L300 1019L295 1020L294 1019L291 1021L283 1027L282 1030L277 1035L276 1039L273 1041L270 1040L273 1043L274 1045L272 1047L268 1049L270 1049L270 1051L266 1052L266 1051L265 1051L259 1058L259 1063L263 1064L267 1067L266 1070L261 1073L259 1077L257 1079L258 1079L258 1081L254 1082L254 1083L250 1084L249 1086L244 1089L242 1092L240 1093L239 1095L238 1095L236 1096L236 1099L234 1103L232 1103L229 1106L226 1107L224 1110L220 1110L219 1111L221 1112L216 1113L214 1115L216 1116L217 1117L215 1120L214 1118L212 1121L205 1124L203 1128L203 1124L202 1124L195 1129L191 1130L189 1132L186 1132L185 1132L186 1130L188 1129L185 1128L179 1136L176 1138L174 1134L173 1139L171 1139L169 1138L169 1140L167 1141L167 1137L171 1135L178 1126L183 1123L188 1121L188 1122L191 1121L190 1123L192 1125L193 1123L197 1125L195 1121L197 1115L211 1105L211 1106L213 1107L213 1102L217 1097L222 1093L225 1094L223 1090L224 1083L224 1082L228 1081L225 1079L225 1076L230 1070L230 1070L232 1063L229 1068L218 1073L215 1068L216 1065L219 1066L216 1063L213 1067L212 1066L212 1076L210 1077L203 1067L201 1069L196 1064L192 1068L188 1069L186 1072L182 1073L179 1072L183 1069L182 1065L184 1063L181 1064L180 1062L180 1060L182 1054L178 1042L176 1040L179 1033L181 1032L179 1032L173 1040L175 1041L174 1046L173 1046L168 1049L161 1049L159 1048L159 1046L153 1039L149 1037L150 1035L146 1035L152 1027L157 1030L156 1033L160 1030L163 1034L166 1030L161 1028L164 1027L163 1026L160 1028L149 1027L148 1026L151 1023L149 1023L149 1021L147 1022L147 1019L146 1021L146 1023L144 1023L143 1019L141 1018L142 1014L139 1015L138 1012L142 1011L139 1008L144 1007L143 1005L143 1002L148 994L150 993L152 994L152 992L153 991L154 989L152 991L152 984L153 982L156 982L155 980L156 978L161 977L164 980L163 982L165 980L167 981L171 980L174 977L177 971L179 971L180 972L187 971L189 970L192 964L190 954L188 951L185 950L186 948L188 948L191 947L191 943L189 939L185 942L182 941L172 952L171 948L168 945L167 946L169 948L169 950L163 947L157 947L152 948L150 950L139 947L135 943L136 939L131 933L135 933L135 931L139 931L138 930L126 927L120 923L119 921L121 919L121 921L124 919L126 916L129 916L133 911L136 909L138 909L140 910L144 909L144 909L142 907L142 905L155 898L163 897L164 898L161 898L162 900L161 906L160 907L163 911L171 910L174 912L181 912L182 911L185 906L188 907L189 907L190 908L189 904L185 903L182 904L181 903L181 901L178 895L175 894L175 893L174 890L176 889L180 893L179 896L181 899L184 901L188 900L194 904L198 902L197 899L196 897L194 898L191 896L186 899L181 895L181 893L184 888L183 887L180 886L176 887L176 885L174 887L165 885L163 883L159 872L146 860L140 857L138 854L132 852L135 850L134 851L134 852L136 850L138 837L145 838L157 836L161 833L165 829L168 823L170 813L181 796L182 798L179 801L190 797L199 788L200 789L199 792L200 792L199 796L201 796L201 797L202 791L203 792L206 790L203 790L200 787L199 787L203 782L207 779L208 780L207 782L208 783L210 782L214 782L215 781L221 780L227 774L232 766L235 763L236 763L234 765L235 767L244 770L244 772L242 776L239 778L240 781L244 779L248 773L251 773L253 776L252 779L258 782L261 779L268 778L277 780L278 782L276 784L275 786L277 787L277 789L282 789L281 792L288 793L293 791L297 793L301 791L307 791L313 793L315 796L319 795L321 797L323 799L329 801L333 800L342 801L348 805L354 806L356 805L368 802L373 805L377 809L383 812L386 816L390 816L390 1039L395 1041L395 1039L400 1042L403 1039L409 1039L408 1044L413 1047L414 1050L424 1061L425 1067L426 1067L432 1062L434 1062L435 1056L437 1056L437 1053L445 1050L450 1054L451 1060L456 1063L457 1067L462 1071L466 1076L466 1078L478 1099L477 1101L480 1102L479 1106L481 1107L482 1110L484 1110L493 1115L495 1117L496 1119L499 1119L500 1123ZM467 1129L464 1134L463 1130L467 1129ZM487 1137L488 1140L486 1140L485 1138L484 1134L486 1135L487 1137ZM479 1119L479 1122L477 1122L475 1120L473 1120L473 1117L476 1112L479 1117L479 1119ZM490 1130L488 1135L486 1134L486 1132L483 1135L482 1136L482 1135L482 1131L484 1128L484 1124L488 1122L490 1126L490 1130ZM466 1103L469 1103L470 1105L470 1110L467 1106L468 1110L468 1112L464 1113L463 1107L460 1103L461 1102L466 1103ZM471 1141L474 1141L473 1144L472 1144L469 1140L468 1136L465 1134L467 1133L469 1135L471 1141ZM450 1096L454 1107L453 1117L452 1116L450 1112L451 1109L448 1108L448 1106L447 1106L448 1102L445 1098L443 1102L442 1103L442 1098L446 1093L450 1096ZM453 1081L458 1082L459 1084L462 1091L458 1084L457 1084L457 1085L461 1092L461 1096L456 1102L454 1101L455 1094L453 1091L451 1078L453 1081ZM443 1080L444 1082L443 1084L444 1084L447 1082L450 1084L450 1088L447 1089L450 1089L451 1092L451 1094L448 1092L444 1091L443 1095L441 1095L439 1090L434 1085L437 1080L439 1082L439 1081L443 1080ZM464 1115L468 1115L469 1119L474 1123L478 1130L475 1128L474 1130L476 1130L478 1133L478 1135L480 1135L480 1142L479 1144L475 1140L474 1139L474 1136L473 1138L472 1138L469 1133L470 1132L469 1130L470 1128L467 1128L463 1125L464 1124L466 1125L468 1122L466 1120L463 1122L465 1118L464 1115ZM460 1106L463 1109L461 1111L461 1119L459 1119L458 1120L458 1117L458 1114L459 1113L456 1107L457 1104L459 1104L460 1106ZM1053 1295L1085 1295L1087 1291L1089 1291L1090 1290L1091 1291L1093 1289L1093 1287L1097 1282L1098 1277L1099 1274L1100 1270L1108 1259L1109 1260L1110 1262L1111 1263L1117 1261L1122 1265L1122 1285L1126 1286L1125 1291L1127 1293L1129 1293L1129 1297L1130 1297L1128 1300L1122 1301L1119 1304L1118 1302L1116 1303L1116 1302L1115 1305L1112 1304L1113 1303L1112 1303L1112 1301L1110 1303L1109 1309L1105 1310L1104 1309L1104 1311L1103 1309L1103 1311L1102 1310L1102 1312L1099 1311L1097 1314L1098 1314L1095 1318L1092 1325L1094 1328L1092 1329L1090 1332L1093 1333L1096 1340L1100 1339L1099 1336L1098 1335L1099 1335L1100 1337L1101 1341L1093 1343L1093 1340L1088 1343L1089 1340L1087 1341L1086 1339L1085 1345L1071 1346L1064 1349L1060 1353L1061 1349L1060 1346L1061 1351L1057 1356L1058 1357L1060 1358L1059 1366L1059 1363L1057 1368L1056 1369L1056 1371L1052 1376L1050 1376L1051 1374L1049 1373L1045 1370L1046 1366L1048 1365L1049 1363L1044 1368L1046 1375L1049 1379L1048 1381L1049 1381L1050 1383L1041 1399L1040 1396L1043 1389L1041 1389L1042 1388L1041 1386L1041 1384L1039 1385L1037 1383L1037 1381L1040 1381L1038 1379L1037 1380L1038 1378L1038 1377L1037 1377L1037 1376L1038 1376L1039 1375L1038 1375L1038 1373L1039 1371L1041 1371L1040 1371L1041 1369L1039 1369L1039 1370L1038 1371L1038 1370L1037 1372L1037 1371L1036 1373L1034 1372L1036 1374L1035 1375L1034 1375L1036 1384L1033 1382L1037 1388L1032 1385L1031 1384L1031 1385L1030 1383L1028 1383L1030 1377L1027 1381L1027 1384L1030 1384L1031 1386L1035 1387L1037 1390L1037 1393L1035 1393L1029 1387L1035 1393L1037 1394L1036 1395L1037 1396L1035 1398L1032 1395L1037 1399L1037 1401L1036 1401L1034 1398L1027 1397L1033 1399L1035 1403L1040 1402L1045 1416L1041 1405L1040 1408L1042 1412L1039 1410L1039 1412L1037 1411L1038 1412L1036 1412L1034 1413L1033 1411L1033 1414L1039 1414L1039 1417L1041 1414L1042 1416L1042 1418L1038 1422L1035 1421L1034 1419L1033 1421L1030 1419L1035 1423L1032 1426L1029 1424L1030 1426L1033 1427L1035 1426L1036 1427L1036 1428L1027 1431L1026 1429L1026 1432L1022 1435L1021 1439L1020 1436L1020 1439L1016 1439L1012 1441L1008 1447L1008 1445L1007 1448L1002 1453L1001 1452L1001 1454L996 1456L994 1456L995 1457L994 1459L992 1457L993 1459L991 1463L989 1463L989 1464L987 1467L988 1467L986 1470L987 1471L986 1471L985 1476L987 1488L995 1503L994 1505L995 1509L994 1506L994 1502L993 1504L993 1502L992 1500L993 1504L1000 1522L999 1532L996 1538L993 1540L989 1540L989 1538L991 1539L989 1538L986 1532L983 1531L980 1525L982 1523L980 1524L980 1520L978 1520L978 1521L977 1521L973 1514L976 1510L973 1509L974 1511L973 1511L972 1510L973 1498L963 1486L960 1484L957 1485L956 1486L947 1489L946 1488L946 1487L947 1488L946 1487L943 1484L944 1482L942 1483L935 1481L939 1481L937 1480L928 1481L930 1480L930 1479L928 1479L927 1481L925 1482L926 1481L924 1482L920 1483L922 1482L920 1477L919 1481L911 1480L907 1481L904 1483L898 1481L896 1484L897 1485L903 1483L903 1484L902 1485L904 1486L906 1485L906 1487L903 1490L905 1492L910 1494L908 1497L908 1496L906 1497L905 1494L898 1491L899 1493L898 1496L896 1493L892 1495L887 1493L888 1493L888 1490L885 1490L881 1487L879 1489L879 1490L877 1490L868 1488L862 1488L861 1487L862 1486L862 1486L861 1487L861 1489L852 1492L855 1490L852 1490L853 1488L850 1489L851 1493L847 1497L838 1503L840 1501L835 1501L834 1500L836 1503L833 1504L832 1503L832 1506L828 1506L829 1507L830 1507L829 1508L826 1510L827 1512L826 1516L822 1514L823 1516L825 1517L824 1520L826 1525L829 1530L829 1531L826 1532L809 1526L805 1519L805 1513L797 1504L792 1495L786 1488L777 1487L773 1489L771 1494L767 1497L756 1490L754 1487L751 1479L739 1468L736 1465L718 1465L718 1470L690 1470L652 1456L653 1453L629 1456L625 1447L619 1441L616 1441L615 1438L609 1437L604 1433L595 1432L594 1431L594 1425L591 1423L591 1421L587 1418L581 1410L581 1407L582 1403L578 1401L576 1399L575 1394L576 1391L579 1395L576 1389L577 1389L585 1388L576 1387L575 1387L575 1391L571 1388L570 1389L570 1386L571 1386L563 1377L562 1366L556 1358L559 1344L555 1325L557 1318L558 1317L557 1317L559 1313L561 1287L560 1278L568 1279L565 1277L559 1277L560 1272L561 1275L561 1271L559 1270L559 1268L562 1267L559 1266L559 1267L556 1256L553 1252L553 1246L560 1249L569 1249L570 1250L572 1249L573 1253L569 1258L569 1261L571 1260L569 1260L570 1259L575 1253L575 1255L573 1257L574 1259L574 1262L573 1262L572 1263L572 1261L570 1264L573 1265L576 1261L576 1255L578 1251L576 1249L576 1250L575 1249L576 1247L573 1244L575 1244L575 1241L572 1236L848 1236L848 1231L851 1231L854 1240L859 1241L863 1244L866 1242L870 1242L875 1245L876 1247L880 1247L885 1251L891 1248L893 1250L899 1250L901 1251L905 1251L916 1247L951 1268L952 1272L954 1274L959 1273L960 1280L964 1279L965 1281L964 1283L974 1290L979 1315L975 1328L969 1332L969 1334L970 1339L973 1341L976 1341L987 1334L998 1331L1010 1326L1011 1324L1008 1316L1013 1314L1032 1314L1039 1305L1048 1296L1053 1295ZM1075 1350L1075 1351L1081 1349L1073 1353L1068 1354L1061 1355L1060 1355L1060 1353L1064 1351L1074 1350L1077 1348L1075 1350ZM1118 1304L1117 1306L1116 1305L1117 1303L1118 1304ZM1058 1356L1058 1355L1059 1354L1058 1356ZM1095 1345L1092 1345L1093 1344L1095 1345ZM1088 1343L1087 1344L1087 1342L1088 1341L1088 1343ZM1100 1346L1098 1346L1099 1345L1100 1344L1100 1346ZM1045 1423L1043 1423L1045 1423L1045 1417L1045 1423ZM996 1540L994 1542L996 1540L997 1538L996 1540ZM882 1491L880 1490L881 1489L882 1491ZM617 1452L615 1452L614 1450L617 1452ZM600 1439L597 1438L599 1438L600 1438L600 1439ZM601 1437L605 1438L602 1438L601 1437ZM617 1445L617 1446L616 1446L615 1445L617 1445ZM572 1241L571 1241L571 1242L570 1241L572 1241ZM570 1244L569 1244L568 1243L570 1244ZM574 1249L575 1251L575 1250L576 1252L576 1253L573 1249L573 1248L574 1246L575 1247L573 1248L574 1249ZM990 1545L989 1545L991 1544L990 1545ZM986 1474L985 1477L985 1475L986 1474ZM911 1489L911 1489L911 1488L911 1489ZM908 1484L907 1484L908 1483L908 1484ZM576 1260L575 1261L575 1259L576 1260ZM1114 1306L1113 1306L1113 1306L1114 1306Z","u":"M2182 1265L2175 1265L2173 1267L2170 1268L2168 1270L2166 1270L2163 1271L2158 1272L2151 1279L2153 1277L2152 1274L2149 1278L2149 1285L2147 1281L2145 1281L2144 1280L2138 1278L2137 1278L2136 1279L2134 1280L2132 1278L2125 1280L2118 1277L2118 1276L2120 1275L2116 1273L2124 1274L2126 1272L2124 1273L2120 1271L2118 1263L2119 1267L2119 1271L2115 1271L2116 1269L2114 1272L2108 1273L2107 1277L2102 1283L2096 1285L2097 1291L2094 1289L2088 1291L2088 1292L2083 1290L2082 1289L2085 1288L2085 1286L2089 1280L2090 1274L2092 1273L2092 1275L2093 1274L2096 1275L2097 1274L2098 1276L2101 1275L2099 1273L2099 1269L2096 1267L2095 1262L2091 1259L2092 1255L2091 1252L2089 1252L2088 1250L2085 1249L2085 1250L2083 1248L2075 1244L2072 1246L2068 1246L2063 1248L2062 1252L2055 1253L2050 1256L2046 1252L2034 1252L2032 1250L2029 1252L2028 1250L2026 1249L2023 1245L2021 1245L2021 1243L2025 1235L2028 1236L2027 1234L2027 1227L2037 1215L2040 1215L2041 1213L2040 1209L2041 1207L2037 1200L2036 1195L2040 1196L2044 1191L2053 1190L2059 1191L2071 1193L2073 1196L2077 1196L2077 1198L2079 1196L2082 1195L2086 1197L2087 1198L2091 1195L2093 1199L2102 1198L2105 1201L2106 1200L2106 1194L2110 1188L2116 1187L2121 1188L2124 1184L2128 1185L2131 1184L2137 1184L2144 1193L2144 1194L2141 1194L2143 1200L2142 1201L2148 1203L2151 1202L2152 1204L2153 1205L2154 1212L2156 1215L2159 1214L2161 1215L2163 1217L2166 1218L2168 1216L2174 1215L2177 1219L2180 1222L2183 1220L2189 1224L2192 1223L2198 1228L2201 1227L2201 1232L2199 1235L2197 1236L2200 1239L2198 1239L2196 1243L2198 1243L2198 1247L2200 1247L2198 1253L2189 1254L2186 1256L2184 1257L2182 1261L2183 1262L2182 1265ZM2120 1278L2117 1278L2115 1276L2115 1275L2116 1277L2120 1278ZM2136 1279L2137 1278L2138 1278L2144 1280L2145 1281L2147 1281L2148 1284L2150 1285L2155 1291L2160 1290L2162 1289L2166 1289L2164 1294L2159 1295L2158 1294L2155 1294L2151 1298L2147 1298L2145 1299L2141 1303L2137 1303L2134 1301L2136 1296L2136 1294L2129 1290L2126 1290L2125 1289L2137 1281L2136 1279Z","r":"M2776 573L2774 573L2773 572L2774 568L2776 573ZM2769 590L2767 590L2768 584L2770 584L2771 586L2769 590ZM2801 426L2799 427L2800 422L2801 421L2803 423L2801 426ZM2568 695L2562 694L2561 693L2563 692L2568 695ZM2627 672L2626 674L2625 673L2624 670L2626 670L2627 672ZM2648 659L2647 661L2644 660L2644 659L2645 658L2649 657L2648 659ZM2667 639L2667 640L2670 639L2671 641L2669 645L2667 644L2664 644L2663 642L2663 641L2667 639ZM2393 324L2391 324L2387 323L2386 320L2389 318L2391 317L2393 320L2394 322L2393 324ZM3107 1332L3105 1329L3106 1328L3104 1327L3111 1324L3113 1318L3112 1313L3113 1308L3110 1297L3114 1295L3119 1290L3129 1295L3131 1293L3132 1288L3134 1286L3135 1282L3139 1277L3139 1274L3142 1264L3142 1262L3146 1258L3148 1256L3146 1251L3147 1248L3143 1246L3135 1250L3131 1250L3127 1252L3125 1256L3110 1256L3107 1251L3108 1246L3106 1242L3106 1238L3102 1238L3095 1230L3091 1231L3088 1229L3087 1227L3080 1228L3076 1224L3075 1221L3076 1218L3073 1215L3073 1210L3069 1204L3063 1183L3060 1179L3060 1177L3057 1175L3057 1172L3051 1169L3048 1170L3036 1164L3023 1165L3010 1168L3001 1176L3001 1179L3007 1180L3008 1188L3007 1190L3001 1196L2992 1215L2993 1217L2993 1220L2985 1223L2979 1228L2972 1227L2962 1221L2957 1223L2954 1223L2947 1217L2943 1217L2934 1222L2932 1224L2931 1227L2928 1228L2913 1231L2907 1234L2892 1231L2886 1231L2880 1226L2879 1222L2872 1221L2867 1216L2862 1216L2854 1214L2845 1216L2841 1219L2833 1218L2823 1212L2821 1200L2814 1198L2805 1194L2799 1193L2789 1187L2786 1192L2784 1194L2782 1197L2780 1198L2778 1204L2780 1211L2783 1213L2783 1216L2780 1221L2776 1222L2774 1225L2772 1225L2770 1223L2763 1222L2761 1221L2759 1222L2758 1221L2755 1222L2751 1222L2749 1220L2746 1221L2744 1217L2743 1212L2731 1211L2729 1209L2726 1210L2724 1207L2722 1210L2718 1210L2714 1214L2710 1214L2707 1217L2701 1219L2700 1221L2696 1222L2697 1225L2694 1227L2692 1227L2691 1229L2689 1228L2688 1229L2682 1229L2680 1233L2674 1235L2666 1228L2667 1226L2667 1224L2662 1229L2652 1227L2650 1223L2650 1220L2643 1217L2639 1209L2634 1205L2628 1207L2625 1210L2615 1209L2614 1206L2611 1206L2611 1202L2607 1201L2604 1202L2604 1206L2600 1209L2595 1197L2579 1168L2565 1155L2564 1153L2567 1153L2568 1148L2554 1154L2552 1158L2548 1159L2545 1162L2544 1165L2542 1163L2539 1162L2534 1165L2533 1161L2537 1157L2537 1155L2532 1157L2529 1154L2526 1154L2526 1156L2524 1157L2522 1150L2520 1152L2513 1153L2511 1152L2512 1146L2507 1133L2502 1136L2495 1132L2490 1132L2485 1135L2482 1136L2482 1139L2462 1144L2459 1144L2455 1145L2451 1150L2449 1149L2445 1149L2419 1157L2412 1156L2410 1162L2412 1163L2415 1163L2415 1164L2412 1165L2412 1168L2417 1169L2420 1171L2421 1173L2420 1174L2410 1173L2408 1178L2410 1184L2407 1187L2404 1187L2400 1190L2404 1193L2405 1195L2414 1198L2416 1200L2414 1207L2409 1210L2404 1210L2401 1208L2398 1212L2395 1213L2395 1211L2389 1210L2384 1204L2378 1204L2377 1206L2374 1207L2370 1204L2366 1206L2365 1205L2361 1208L2361 1210L2357 1212L2346 1205L2345 1206L2347 1211L2346 1213L2341 1205L2333 1198L2326 1198L2322 1194L2316 1197L2313 1198L2312 1195L2308 1194L2302 1201L2295 1204L2293 1208L2288 1212L2286 1211L2288 1221L2288 1222L2283 1223L2277 1215L2274 1215L2273 1220L2269 1226L2268 1231L2270 1234L2267 1239L2266 1243L2267 1245L2271 1248L2271 1252L2273 1255L2275 1254L2282 1256L2290 1270L2289 1271L2286 1270L2285 1272L2292 1277L2287 1279L2287 1282L2285 1282L2282 1285L2277 1285L2276 1287L2275 1285L2275 1288L2271 1298L2270 1297L2267 1301L2268 1303L2270 1304L2273 1308L2275 1315L2276 1311L2275 1322L2284 1337L2286 1338L2279 1347L2273 1346L2267 1339L2266 1339L2256 1334L2257 1330L2253 1329L2249 1326L2248 1328L2245 1326L2238 1329L2237 1328L2238 1326L2228 1320L2216 1320L2206 1315L2201 1315L2200 1317L2187 1305L2182 1303L2179 1299L2175 1299L2172 1295L2166 1292L2169 1291L2167 1290L2169 1289L2172 1291L2176 1290L2176 1287L2179 1281L2180 1280L2181 1282L2182 1279L2185 1279L2181 1275L2179 1275L2178 1272L2185 1271L2184 1269L2193 1266L2192 1262L2187 1264L2186 1264L2188 1262L2186 1263L2182 1265L2183 1262L2182 1261L2183 1258L2186 1256L2188 1254L2198 1253L2200 1247L2198 1247L2198 1243L2196 1243L2198 1239L2200 1239L2197 1236L2199 1235L2201 1232L2201 1227L2198 1228L2192 1223L2189 1224L2183 1220L2180 1222L2177 1219L2174 1215L2168 1216L2166 1218L2163 1217L2161 1215L2159 1214L2156 1215L2154 1212L2153 1205L2152 1204L2151 1202L2148 1203L2142 1201L2143 1200L2141 1194L2144 1194L2144 1193L2137 1184L2131 1184L2128 1185L2124 1184L2121 1188L2118 1187L2116 1184L2116 1177L2113 1172L2114 1169L2121 1171L2127 1167L2127 1166L2125 1164L2124 1161L2122 1160L2118 1159L2118 1155L2114 1153L2111 1147L2112 1145L2108 1142L2110 1138L2108 1134L2109 1129L2102 1124L2099 1124L2095 1127L2093 1122L2090 1121L2088 1122L2086 1119L2083 1120L2081 1118L2082 1114L2079 1106L2076 1106L2078 1097L2075 1094L2074 1093L2075 1088L2078 1087L2075 1080L2074 1069L2079 1060L2082 1058L2080 1056L2081 1050L2083 1052L2085 1048L2089 1049L2091 1045L2101 1048L2102 1046L2097 1042L2091 1042L2086 1038L2085 1035L2086 1036L2087 1033L2085 1032L2082 1034L2078 1035L2093 1019L2109 997L2113 992L2115 984L2112 978L2100 966L2102 965L2105 958L2105 955L2101 952L2100 948L2101 943L2098 941L2096 938L2098 933L2098 932L2096 931L2098 923L2097 922L2101 921L2101 918L2099 911L2091 890L2092 885L2099 874L2100 870L2093 860L2087 856L2085 848L2088 839L2084 837L2091 833L2094 826L2100 823L2102 820L2102 816L2106 819L2109 819L2109 812L2115 814L2118 811L2120 811L2120 807L2130 814L2129 817L2122 815L2121 816L2123 819L2124 821L2130 821L2130 824L2135 822L2133 830L2131 832L2134 831L2137 826L2142 825L2150 828L2153 826L2159 829L2177 843L2184 852L2188 853L2196 860L2198 860L2198 857L2204 866L2210 869L2211 881L2214 882L2212 892L2205 902L2201 905L2193 909L2187 911L2179 910L2170 906L2155 903L2148 898L2145 899L2145 897L2139 895L2136 893L2135 894L2132 892L2128 887L2129 885L2119 884L2125 888L2125 890L2129 895L2132 896L2132 900L2137 902L2134 905L2141 907L2147 914L2148 918L2146 925L2144 927L2148 937L2148 942L2150 943L2149 944L2149 947L2150 950L2154 952L2156 951L2161 956L2164 960L2174 964L2180 961L2181 958L2180 953L2177 951L2172 951L2166 942L2165 938L2168 937L2169 933L2171 932L2175 934L2180 940L2184 940L2196 947L2198 947L2198 944L2201 942L2204 942L2203 937L2198 929L2198 923L2203 919L2207 914L2215 910L2222 900L2226 902L2232 902L2237 907L2235 910L2238 909L2241 913L2241 907L2245 896L2244 889L2243 885L2239 883L2238 881L2242 862L2242 855L2242 853L2233 843L2235 843L2240 847L2251 846L2259 849L2267 862L2267 866L2255 868L2249 877L2249 879L2256 883L2259 890L2265 893L2277 888L2279 876L2279 873L2287 870L2288 870L2288 864L2290 865L2292 865L2308 852L2313 851L2320 847L2323 849L2322 851L2324 852L2327 848L2326 846L2323 845L2338 834L2345 834L2338 837L2340 839L2338 844L2339 850L2338 851L2337 851L2333 852L2333 854L2340 855L2345 854L2347 857L2349 856L2349 851L2354 846L2360 844L2371 847L2382 837L2382 839L2384 837L2389 834L2391 834L2394 842L2391 845L2391 850L2397 852L2399 849L2399 842L2405 842L2409 835L2409 830L2407 831L2402 818L2410 810L2418 813L2426 813L2434 815L2442 819L2449 825L2449 827L2450 827L2464 836L2470 838L2471 841L2477 848L2484 853L2485 852L2488 846L2491 836L2488 837L2485 835L2481 828L2480 821L2476 818L2471 815L2469 819L2468 813L2469 805L2471 806L2472 803L2471 799L2473 784L2471 781L2468 782L2467 781L2467 779L2468 774L2467 774L2466 773L2469 767L2475 763L2483 754L2486 744L2490 722L2494 712L2497 712L2496 714L2497 715L2515 714L2519 717L2524 718L2528 721L2526 744L2523 754L2519 759L2519 761L2521 766L2526 771L2527 777L2527 792L2525 798L2526 812L2526 835L2528 839L2535 846L2536 849L2531 857L2531 868L2526 872L2518 887L2517 889L2514 889L2515 896L2513 896L2507 900L2504 898L2507 894L2503 896L2499 892L2497 892L2492 892L2490 893L2492 898L2503 904L2514 904L2519 907L2523 905L2524 899L2535 891L2538 888L2541 877L2548 868L2547 860L2544 850L2546 841L2551 838L2561 835L2565 835L2572 849L2572 867L2578 873L2589 872L2588 871L2576 868L2575 861L2577 856L2580 855L2577 837L2575 837L2560 828L2554 828L2551 831L2548 832L2544 830L2540 831L2538 829L2539 822L2536 814L2536 811L2538 801L2543 789L2535 768L2531 762L2537 749L2545 744L2550 739L2551 730L2548 717L2549 716L2552 716L2554 718L2556 725L2556 729L2557 735L2554 745L2553 745L2552 750L2555 755L2555 759L2553 762L2553 765L2557 768L2561 769L2567 769L2569 772L2570 770L2576 771L2583 778L2585 778L2590 777L2591 776L2587 776L2585 775L2582 767L2579 766L2575 766L2564 759L2560 747L2564 744L2569 743L2576 749L2578 749L2582 747L2582 746L2580 741L2578 740L2575 742L2574 739L2580 733L2585 731L2594 732L2600 737L2608 741L2609 745L2617 753L2621 754L2628 752L2631 753L2632 755L2630 762L2623 768L2622 776L2623 782L2622 788L2622 794L2626 779L2629 777L2630 779L2630 788L2627 799L2629 803L2631 803L2631 798L2635 796L2637 793L2637 789L2632 773L2636 759L2635 754L2632 748L2626 747L2623 742L2621 736L2618 734L2611 731L2608 728L2607 721L2608 713L2608 710L2605 708L2604 703L2604 699L2606 695L2606 691L2618 688L2635 688L2647 684L2651 686L2654 685L2656 682L2666 680L2669 680L2670 682L2664 689L2661 691L2658 694L2658 696L2658 700L2667 707L2667 707L2660 699L2659 695L2664 691L2671 689L2676 683L2672 680L2666 667L2660 664L2662 660L2664 659L2667 660L2669 664L2672 662L2664 654L2658 652L2659 648L2661 649L2662 645L2667 650L2669 649L2674 641L2675 638L2671 635L2669 636L2670 632L2672 631L2677 633L2685 627L2687 624L2693 620L2696 620L2702 615L2710 613L2715 613L2718 610L2724 609L2741 602L2742 600L2737 602L2736 600L2734 602L2732 600L2731 602L2729 602L2730 595L2731 597L2733 594L2736 596L2741 593L2745 594L2746 592L2750 594L2756 593L2761 595L2757 603L2757 604L2765 598L2766 599L2765 603L2769 601L2774 597L2775 599L2777 595L2779 595L2780 593L2787 588L2796 594L2798 597L2796 604L2794 606L2795 607L2799 601L2798 593L2796 588L2788 578L2789 577L2796 578L2803 578L2808 576L2811 578L2813 578L2816 580L2817 578L2812 576L2810 576L2809 575L2811 568L2809 563L2810 556L2812 554L2815 547L2826 532L2831 527L2836 527L2840 522L2842 522L2848 526L2850 528L2853 531L2857 532L2859 533L2861 538L2857 540L2854 545L2842 551L2856 551L2857 555L2858 556L2861 553L2867 555L2869 554L2873 556L2874 559L2866 574L2864 573L2864 577L2867 577L2868 578L2872 576L2877 576L2879 574L2880 568L2882 567L2886 568L2894 567L2900 568L2905 566L2911 568L2919 575L2921 578L2919 582L2923 580L2926 582L2928 593L2927 596L2928 596L2931 593L2932 591L2930 588L2933 588L2936 603L2939 602L2936 616L2935 616L2935 614L2934 611L2931 611L2926 605L2925 604L2925 605L2927 609L2930 616L2932 614L2932 614L2934 617L2937 621L2936 627L2929 638L2922 644L2919 648L2913 651L2909 655L2904 659L2902 662L2898 664L2899 666L2898 670L2895 673L2891 675L2882 687L2878 689L2873 689L2867 699L2862 700L2857 712L2851 718L2857 716L2865 706L2878 705L2883 702L2884 700L2891 698L2893 694L2896 695L2899 695L2908 687L2909 685L2907 684L2901 686L2897 685L2897 683L2899 678L2903 675L2911 678L2911 674L2915 675L2912 677L2914 682L2921 686L2928 685L2929 682L2928 677L2930 679L2934 688L2932 695L2935 699L2935 709L2931 717L2932 719L2933 723L2937 723L2937 723L2933 720L2932 718L2935 709L2936 703L2939 699L2935 696L2935 693L2941 691L2948 690L2953 686L2965 687L2973 690L2985 690L2989 692L2989 694L2985 695L2984 702L2997 712L3006 712L3010 713L3017 712L3020 714L3025 715L3028 714L3025 712L3025 710L3032 712L3036 704L3033 696L3034 689L3035 688L3038 689L3040 686L3045 685L3056 693L3056 695L3063 692L3063 693L3063 697L3066 699L3070 692L3077 694L3083 699L3083 702L3086 702L3089 704L3089 707L3091 707L3091 709L3086 714L3090 715L3092 719L3093 721L3088 725L3084 727L3085 728L3091 728L3093 730L3094 734L3094 739L3093 741L3089 742L3078 730L3077 731L3089 752L3091 750L3091 746L3092 747L3095 753L3092 752L3088 755L3089 757L3091 757L3098 772L3105 779L3107 779L3108 777L3110 783L3112 784L3114 781L3120 768L3120 765L3122 756L3127 747L3128 752L3131 757L3137 762L3141 764L3147 764L3150 760L3154 759L3156 757L3161 756L3171 763L3179 772L3178 769L3181 766L3183 766L3179 764L3180 759L3182 757L3185 758L3187 756L3188 756L3192 762L3200 760L3197 754L3197 748L3194 746L3196 744L3198 739L3202 738L3196 737L3194 739L3192 739L3191 733L3196 728L3205 728L3211 725L3210 721L3207 716L3208 715L3213 716L3215 718L3221 720L3235 721L3252 725L3263 730L3262 733L3248 732L3246 734L3242 736L3243 738L3245 739L3250 736L3268 735L3266 740L3261 746L3260 746L3262 740L3261 740L3258 737L3257 742L3258 746L3254 748L3251 747L3250 752L3252 754L3258 752L3261 750L3273 733L3284 734L3295 739L3300 744L3300 748L3299 749L3291 751L3290 754L3295 755L3299 757L3301 760L3306 760L3307 762L3301 769L3310 764L3316 767L3321 775L3318 776L3325 781L3338 779L3344 777L3350 775L3356 775L3359 773L3374 773L3380 774L3387 778L3394 782L3397 786L3399 791L3400 797L3397 809L3398 812L3409 817L3410 831L3413 835L3413 837L3411 844L3409 847L3411 846L3414 839L3416 837L3415 824L3422 817L3432 814L3435 815L3439 813L3442 814L3445 817L3458 818L3469 820L3476 813L3479 814L3481 818L3483 827L3493 832L3496 840L3505 839L3510 833L3510 830L3506 818L3502 817L3505 810L3505 803L3526 807L3533 811L3534 807L3539 809L3548 810L3559 809L3569 816L3574 817L3579 820L3588 823L3590 826L3593 827L3599 834L3605 837L3607 839L3611 841L3615 846L3612 844L3613 847L3619 850L3619 854L3622 852L3617 847L3625 854L3624 856L3627 856L3647 870L3648 876L3646 878L3648 878L3650 876L3652 879L3651 885L3652 893L3651 897L3655 899L3656 904L3659 901L3659 907L3662 902L3658 897L3659 896L3660 893L3659 889L3655 885L3663 884L3668 886L3667 890L3667 892L3668 891L3668 888L3670 889L3675 889L3670 886L3682 889L3686 896L3695 904L3694 907L3697 905L3698 909L3702 909L3703 911L3702 913L3700 912L3698 913L3695 916L3694 921L3693 922L3689 920L3686 917L3689 922L3689 925L3681 925L3680 924L3677 923L3676 921L3672 921L3676 925L3676 926L3678 926L3677 930L3673 931L3677 932L3678 936L3674 939L3670 940L3669 941L3672 942L3671 946L3675 948L3676 951L3673 951L3671 948L3670 953L3667 953L3666 952L3667 948L3664 952L3663 952L3654 944L3650 941L3646 942L3641 937L3641 931L3639 926L3629 922L3625 925L3616 925L3615 923L3615 919L3612 916L3611 912L3613 912L3615 903L3611 908L3609 907L3609 903L3607 906L3607 909L3604 910L3603 908L3602 915L3603 918L3606 922L3606 925L3603 932L3598 936L3594 941L3585 946L3583 945L3577 944L3572 937L3569 935L3566 936L3564 935L3563 936L3565 936L3570 937L3572 940L3571 942L3568 940L3564 940L3561 938L3558 941L3545 944L3557 942L3561 939L3562 941L3563 944L3561 947L3565 944L3568 945L3574 942L3575 943L3574 950L3577 953L3580 955L3582 952L3585 957L3585 960L3586 961L3587 964L3587 968L3584 969L3585 970L3587 970L3587 974L3588 971L3589 975L3593 978L3594 981L3593 982L3596 987L3595 991L3592 994L3591 997L3580 992L3573 991L3573 987L3570 987L3570 990L3572 992L3567 993L3563 997L3547 1005L3545 1008L3541 1009L3538 1011L3536 1010L3531 1017L3529 1015L3529 1019L3527 1019L3526 1021L3524 1022L3524 1024L3506 1037L3504 1046L3500 1044L3496 1037L3492 1033L3481 1034L3472 1037L3463 1048L3462 1048L3461 1046L3464 1036L3462 1036L3451 1043L3450 1049L3448 1048L3445 1044L3444 1044L3441 1047L3441 1046L3437 1045L3434 1050L3433 1059L3431 1063L3429 1063L3430 1065L3421 1076L3420 1083L3420 1086L3424 1088L3424 1090L3427 1085L3432 1088L3432 1091L3428 1096L3428 1098L3428 1106L3429 1108L3433 1109L3433 1117L3430 1120L3426 1117L3430 1112L3427 1112L3425 1114L3425 1116L3421 1119L3417 1130L3418 1135L3421 1143L3416 1147L3413 1147L3411 1146L3408 1147L3401 1153L3398 1160L3400 1171L3396 1169L3390 1172L3387 1174L3386 1172L3385 1172L3384 1173L3386 1175L3385 1179L3385 1183L3381 1192L3367 1206L3365 1199L3364 1181L3361 1175L3356 1135L3357 1120L3360 1107L3367 1100L3368 1098L3370 1094L3368 1089L3369 1088L3374 1088L3377 1084L3383 1084L3385 1081L3392 1074L3396 1069L3398 1063L3418 1042L3421 1036L3430 1030L3434 1029L3437 1027L3436 1025L3440 1018L3440 1016L3438 1016L3439 1012L3440 1010L3442 998L3446 994L3452 996L3452 995L3454 995L3454 994L3448 992L3444 989L3433 992L3430 1006L3430 1009L3433 1011L3431 1013L3430 1014L3429 1010L3428 1010L3427 1012L3424 1011L3410 1026L3408 1030L3405 1030L3402 1033L3404 1025L3402 1024L3398 1026L3399 1022L3399 1019L3402 1012L3403 1006L3402 1006L3396 1010L3392 1006L3381 1009L3375 1008L3367 1015L3366 1019L3361 1025L3357 1032L3350 1038L3346 1044L3344 1048L3343 1049L3341 1055L3343 1056L3346 1055L3350 1056L3352 1058L3352 1061L3347 1062L3345 1061L3340 1064L3337 1061L3334 1061L3333 1063L3331 1064L3328 1067L3323 1065L3321 1067L3313 1068L3311 1064L3315 1062L3320 1062L3323 1061L3322 1060L3318 1059L3313 1054L3310 1054L3308 1056L3305 1055L3307 1054L3296 1050L3294 1050L3291 1053L3292 1056L3289 1056L3288 1055L3287 1058L3290 1058L3289 1060L3287 1060L3285 1060L3283 1057L3279 1058L3275 1060L3265 1056L3263 1061L3260 1062L3258 1058L3256 1057L3245 1058L3239 1057L3235 1058L3232 1058L3226 1060L3220 1065L3216 1072L3208 1079L3204 1088L3200 1090L3198 1093L3187 1104L3177 1119L3165 1129L3162 1132L3155 1137L3152 1141L3153 1143L3159 1146L3168 1145L3167 1157L3168 1160L3169 1159L3172 1159L3173 1155L3171 1154L3171 1153L3174 1151L3177 1151L3173 1154L3178 1157L3173 1164L3180 1163L3183 1161L3184 1157L3185 1157L3186 1159L3183 1164L3185 1164L3187 1158L3187 1151L3193 1153L3197 1151L3202 1155L3203 1159L3207 1163L3214 1168L3214 1170L3212 1172L3208 1171L3213 1175L3212 1180L3211 1182L3215 1186L3214 1190L3209 1195L3205 1208L3205 1212L3206 1220L3205 1222L3205 1227L3203 1234L3204 1237L3201 1245L3194 1253L3190 1261L3186 1265L3183 1273L3177 1283L3168 1293L3161 1302L3159 1304L3151 1316L3140 1324L3132 1327L3127 1325L3123 1324L3123 1319L3119 1322L3120 1319L3119 1319L3117 1320L3112 1328L3107 1328L3108 1329L3107 1332ZM2274 353L2279 355L2282 355L2284 356L2287 361L2287 367L2280 364L2277 358L2273 368L2271 368L2270 371L2267 371L2265 376L2261 378L2260 370L2256 372L2249 368L2251 365L2268 359L2270 355L2274 353ZM2303 348L2304 349L2308 349L2315 360L2316 360L2317 363L2311 368L2310 372L2303 373L2298 375L2298 376L2298 379L2296 382L2289 382L2287 387L2290 389L2290 395L2288 395L2286 393L2284 399L2282 396L2281 397L2279 399L2277 399L2276 398L2280 392L2279 390L2276 390L2274 391L2273 393L2270 393L2266 387L2279 373L2284 370L2286 374L2291 374L2292 371L2291 362L2292 355L2295 352L2303 348ZM2478 588L2463 599L2443 610L2437 612L2421 621L2416 626L2414 626L2407 636L2403 638L2402 639L2405 640L2405 642L2401 648L2397 648L2398 651L2397 653L2392 650L2390 658L2389 659L2385 657L2386 667L2384 671L2378 675L2379 681L2378 684L2373 682L2375 688L2371 693L2370 698L2366 700L2356 699L2350 695L2348 695L2343 699L2341 694L2342 692L2338 684L2344 678L2346 677L2354 660L2361 657L2359 656L2357 655L2356 652L2359 646L2365 640L2363 638L2360 638L2358 635L2359 632L2362 631L2366 634L2369 629L2368 625L2371 623L2376 625L2378 618L2381 615L2381 612L2384 610L2389 604L2400 599L2401 596L2403 594L2406 594L2409 595L2411 593L2410 589L2412 587L2416 586L2425 589L2430 588L2435 585L2445 582L2450 578L2458 574L2461 567L2468 559L2477 555L2485 558L2489 565L2489 568L2489 574L2482 586L2478 588ZM2353 700L2361 702L2364 704L2362 710L2361 717L2357 719L2356 725L2354 726L2354 731L2355 737L2353 746L2355 748L2360 765L2365 772L2369 778L2376 784L2371 788L2366 786L2365 784L2364 784L2363 784L2366 788L2364 789L2361 786L2361 787L2359 786L2358 787L2357 785L2350 786L2346 784L2346 785L2334 780L2336 778L2336 777L2337 773L2339 774L2338 772L2339 771L2342 772L2336 767L2336 765L2334 765L2333 763L2334 759L2329 760L2324 759L2322 760L2318 760L2315 755L2314 746L2317 741L2319 739L2323 740L2326 734L2329 722L2327 722L2326 719L2329 714L2334 714L2332 707L2334 703L2338 701L2342 701L2348 697L2353 700ZM2765 339L2768 346L2774 354L2777 354L2779 358L2779 362L2772 365L2771 368L2770 372L2773 384L2774 385L2772 390L2746 397L2739 404L2737 404L2730 398L2722 394L2721 391L2716 388L2715 383L2717 379L2719 376L2726 373L2733 357L2728 358L2726 357L2727 352L2731 344L2734 341L2736 341L2748 334L2751 331L2752 326L2758 325L2765 339ZM2777 395L2780 403L2776 413L2777 418L2781 410L2783 411L2784 411L2786 401L2793 403L2795 407L2798 410L2801 417L2798 425L2797 442L2795 444L2792 443L2790 444L2793 447L2795 452L2798 454L2799 461L2794 468L2788 468L2784 470L2781 468L2776 468L2769 463L2768 460L2763 458L2757 458L2755 454L2750 456L2747 452L2742 438L2738 435L2733 434L2731 432L2734 425L2740 418L2743 414L2743 407L2750 399L2753 402L2755 398L2762 399L2771 395L2777 395ZM2829 446L2824 468L2826 466L2830 456L2832 455L2834 452L2838 451L2841 458L2844 461L2845 465L2846 468L2849 467L2851 468L2853 476L2853 485L2847 493L2843 493L2837 497L2830 497L2828 500L2826 498L2812 500L2801 510L2798 511L2795 510L2793 507L2797 498L2800 493L2804 472L2806 470L2810 470L2809 463L2810 458L2811 453L2812 448L2815 446L2816 440L2818 439L2820 445L2823 445L2822 439L2823 436L2824 436L2828 438L2830 441L2831 443L2829 446ZM3600 759L3609 757L3616 759L3625 769L3625 771L3622 774L3619 774L3606 778L3600 776L3596 779L3592 779L3588 781L3586 774L3589 769L3595 762L3600 759ZM2158 933L2158 937L2158 937L2156 935L2155 933L2158 933ZM2227 895L2225 894L2225 893L2226 893L2227 895ZM2329 764L2332 771L2330 775L2331 776L2330 777L2328 772L2327 770L2325 768L2323 767L2322 766L2325 764L2327 765L2327 763L2329 764ZM2765 587L2766 589L2763 589L2763 593L2757 590L2753 589L2754 586L2756 588L2758 586L2762 587L2763 586L2765 587ZM2763 554L2762 556L2761 555L2759 557L2757 554L2753 555L2765 546L2766 550L2763 554ZM2695 547L2693 547L2691 545L2693 542L2696 541L2697 544L2695 547ZM2547 715L2541 710L2542 707L2544 706L2550 709L2547 710L2547 715ZM2555 695L2553 696L2554 694L2556 692L2560 691L2558 695L2555 695ZM2635 673L2634 674L2628 672L2631 670L2635 671L2636 672L2635 673ZM2473 819L2473 822L2470 821L2472 818L2473 818L2473 819ZM2466 790L2466 791L2464 789L2464 784L2465 783L2466 790ZM2500 900L2498 901L2495 895L2495 894L2499 895L2501 895L2500 900ZM2301 400L2300 401L2296 395L2299 391L2303 391L2303 394L2301 398L2301 400ZM2314 407L2314 409L2305 408L2301 405L2307 401L2309 399L2313 401L2312 405L2314 407ZM2308 340L2305 341L2304 338L2304 336L2305 334L2307 332L2309 334L2309 337L2308 340ZM2355 388L2352 391L2350 391L2350 389L2351 387L2352 385L2354 386L2355 388ZM2344 376L2343 379L2338 376L2339 371L2339 368L2344 372L2344 376ZM2397 407L2393 409L2392 408L2389 405L2389 402L2395 397L2398 399L2399 404L2397 407ZM2386 341L2389 350L2389 357L2383 358L2379 357L2377 350L2374 349L2372 342L2374 341L2377 341L2380 336L2386 341ZM2303 829L2302 833L2301 831L2296 838L2289 841L2287 842L2284 840L2283 836L2283 827L2286 822L2290 820L2292 820L2302 827L2303 829ZM2434 362L2430 362L2425 355L2431 346L2441 344L2443 334L2443 332L2446 331L2448 331L2452 334L2454 340L2454 348L2450 355L2445 359L2434 362ZM2380 397L2378 398L2374 396L2373 393L2372 381L2370 377L2371 375L2375 376L2385 377L2390 380L2393 384L2384 385L2383 387L2383 392L2380 397ZM2422 354L2422 356L2421 367L2417 369L2416 372L2413 374L2411 379L2407 379L2403 375L2397 379L2393 374L2393 370L2394 362L2397 354L2401 353L2402 354L2403 356L2405 356L2416 350L2421 352L2422 354ZM2411 347L2408 348L2403 346L2401 344L2401 342L2406 338L2415 337L2416 340L2411 347ZM2335 393L2329 394L2323 392L2322 389L2326 387L2327 384L2329 381L2333 381L2335 385L2339 388L2338 391L2335 393ZM2371 384L2371 393L2370 400L2362 400L2357 398L2360 392L2360 384L2367 385L2367 383L2371 384ZM2378 307L2379 310L2384 313L2386 316L2384 318L2379 319L2380 327L2379 331L2375 335L2368 328L2365 332L2364 332L2362 329L2357 331L2355 323L2358 322L2362 324L2364 318L2367 316L2371 308L2374 308L2377 306L2378 307ZM2347 336L2355 342L2362 342L2365 344L2377 357L2376 359L2368 365L2363 367L2357 366L2355 362L2351 359L2347 360L2345 357L2341 355L2340 352L2344 350L2344 344L2346 336L2347 336ZM2437 303L2435 304L2429 303L2426 302L2425 300L2421 298L2423 296L2428 296L2437 298L2438 300L2437 303ZM2383 296L2380 297L2379 296L2380 290L2381 288L2393 286L2394 288L2394 293L2383 296ZM2727 422L2722 422L2711 410L2711 405L2712 402L2718 401L2722 401L2726 404L2738 410L2736 415L2727 422ZM2716 334L2712 339L2700 336L2699 332L2701 330L2711 331L2715 332L2716 334ZM2563 424L2564 426L2565 424L2576 431L2576 432L2567 433L2566 430L2562 428L2561 424L2561 423L2563 424ZM2600 353L2591 355L2590 353L2592 346L2598 345L2604 348L2603 352L2600 353ZM2507 708L2500 710L2499 708L2500 699L2501 696L2509 693L2512 695L2516 701L2516 705L2507 708ZM2576 735L2571 735L2569 734L2576 723L2583 726L2584 728L2576 735ZM2595 720L2589 719L2586 716L2592 708L2595 714L2595 720ZM2622 622L2622 625L2621 625L2620 629L2619 626L2617 627L2616 625L2615 624L2617 621L2619 622L2619 619L2622 618L2622 622ZM2405 808L2404 814L2402 815L2400 814L2398 815L2396 813L2395 810L2391 808L2390 809L2387 804L2385 798L2388 793L2390 792L2396 800L2405 808ZM2010 1134L2006 1139L2009 1140L2012 1140L2012 1134L2014 1134L2021 1138L2026 1138L2028 1141L2027 1146L2027 1150L1996 1148L1999 1145L2000 1140L2005 1139L2010 1134Z"};
var XT={"ru":{"back":"Назад","money":"Деньги","map":"Карта городов","here":"Вы здесь","move":"Переехать","buy":"Купить за {0} $","start_city":"Стартовый город","bonus":"+{0}% к оплате и {1}–{2} $ за каждые 100 доставок","world":"Весь мир","eu":"Европа","lv_a":"Уровень {0}: +{1}% к оплате.","lv_max":"Максимальный","lv_next":"До следующего {0} заказов","ch_title":"Успей вовремя","ch_item":"{0} нажатий за {1} мин","ch_start":"Начать","ch_left":"{0} из {1}, осталось {2}","ch_win":"Успел! Награда +{0}","lvup":"Новый уровень {0}! Оплата выросла","combo":"Серия {0}! Бонус +{1}","city_bonus":"{0}: 100 доставок, бонус +{1} $","top":"Рейтинг курьеров","loading":"Загрузка…","top_off":"Рейтинг работает, когда игра открыта через вашего Telegram-бота и сервер запущен.","orders":"{0} заказов","place":"Ваше место: {0}","haul":"Отправить в {0}: +{1} $, {2}","haul_go":"Дальний заказ","haul_on":"Едет в {0}: осталось {1}","haul_done":"Доставлено в {0}! +{1} $","job":"Выбери заказ","job_near":"Рядом","job_far":"Далеко","job_frag":"Хрупкий","job_info":"{0} доставок за {1} с, +{2} $","job_prog":"{0}: {1} из {2}, {3} с","job_ok":"Заказ выполнен! +{0} $","job_fail":"Не успел с заказом","p_talin":"Тихий старый город","p_kyiv":"Каштаны: энергии уходит на 15% меньше","p_odesa":"Море и туристы: чаевые чаще на 8%","p_ny":"Щедрый город: чаевые x5 вместо x3","p_spb":"Дожди весной и осенью: оплата +15%","p_msk":"Пробки: оплата +15%, энергии уходит на 15% больше","n_talin":"Верхний Талин","n_kyiv":"Киев","n_odesa":"Одесса","n_ny":"Нью-Йорк","n_spb":"Санкт-Петербург","n_msk":"Москва"},"uk":{"back":"Назад","money":"Гроші","map":"Карта міст","here":"Ви тут","move":"Переїхати","buy":"Купити за {0} $","start_city":"Стартове місто","bonus":"+{0}% до оплати та {1}–{2} $ за кожні 100 доставок","world":"Увесь світ","eu":"Європа","lv_a":"Рівень {0}: +{1}% до оплати.","lv_max":"Максимальний","lv_next":"До наступного {0} замовлень","ch_title":"Встигни вчасно","ch_item":"{0} натискань за {1} хв","ch_start":"Почати","ch_left":"{0} з {1}, залишилось {2}","ch_win":"Встиг! Нагорода +{0}","lvup":"Новий рівень {0}! Оплата зросла","combo":"Серія {0}! Бонус +{1}","city_bonus":"{0}: 100 доставок, бонус +{1} $","top":"Рейтинг кур'єрів","loading":"Завантаження…","top_off":"Рейтинг працює, коли гра відкрита через вашого Telegram-бота і сервер запущений.","orders":"{0} замовлень","place":"Ваше місце: {0}","haul":"Відправити в {0}: +{1} $, {2}","haul_go":"Далеке замовлення","haul_on":"Їде в {0}: залишилось {1}","haul_done":"Доставлено в {0}! +{1} $","job":"Обери замовлення","job_near":"Поруч","job_far":"Далеко","job_frag":"Крихке","job_info":"{0} доставок за {1} с, +{2} $","job_prog":"{0}: {1} з {2}, {3} с","job_ok":"Замовлення виконано! +{0} $","job_fail":"Не встиг із замовленням","p_talin":"Тихе старе місто","p_kyiv":"Каштани: енергії йде на 15% менше","p_odesa":"Море й туристи: чайові частіше на 8%","p_ny":"Щедре місто: чайові x5 замість x3","p_spb":"Дощі навесні та восени: оплата +15%","p_msk":"Затори: оплата +15%, енергії йде на 15% більше","n_talin":"Верхній Талін","n_kyiv":"Київ","n_odesa":"Одеса","n_ny":"Нью-Йорк","n_spb":"Санкт-Петербург","n_msk":"Москва"},"en":{"back":"Back","money":"Money","map":"City map","here":"You are here","move":"Move","buy":"Buy for {0} $","start_city":"Starting city","bonus":"+{0}% pay and {1}–{2} $ per 100 deliveries","world":"World","eu":"Europe","lv_a":"Level {0}: +{1}% pay.","lv_max":"Maximum","lv_next":"{0} orders to the next one","ch_title":"Beat the clock","ch_item":"{0} taps in {1} min","ch_start":"Start","ch_left":"{0} of {1}, {2} left","ch_win":"Made it! Reward +{0}","lvup":"New level {0}! Pay went up","combo":"Streak {0}! Bonus +{1}","city_bonus":"{0}: 100 deliveries, bonus +{1} $","top":"Courier ranking","loading":"Loading…","top_off":"The ranking works when the game is opened through your Telegram bot and the server is running.","orders":"{0} orders","place":"Your place: {0}","haul":"Send to {0}: +{1} $, {2}","haul_go":"Long-haul order","haul_on":"On the way to {0}: {1} left","haul_done":"Delivered to {0}! +{1} $","job":"Pick an order","job_near":"Nearby","job_far":"Far","job_frag":"Fragile","job_info":"{0} deliveries in {1} s, +{2} $","job_prog":"{0}: {1} of {2}, {3} s","job_ok":"Order done! +{0} $","job_fail":"Too slow for that order","p_talin":"A quiet old town","p_kyiv":"Chestnuts: 15% less energy spent","p_odesa":"Sea and tourists: tips 8% more often","p_ny":"Generous city: tips x5 instead of x3","p_spb":"Spring and autumn rain: +15% pay","p_msk":"Traffic jams: +15% pay, 15% more energy","n_talin":"Upper Talin","n_kyiv":"Kyiv","n_odesa":"Odesa","n_ny":"New York","n_spb":"Saint Petersburg","n_msk":"Moscow"}};
function X(k,a){var s=(XT[S.lang]||XT.ru)[k];(a||[]).forEach(function(v,i){s=s.split("{"+i+"}").join(v)});return s}
function cn(c){return X("n_"+c.id)}
function cid(){return city().id}
function cityPay(){var i=cid(),sn=season().id;return i==="msk"?1.15:i==="spb"&&(sn==="spring"||sn==="autumn")?1.15:i==="par"?1.1:i==="lon"&&sn==="autumn"?1.15:1}
function cityEn(){var i=cid();return i==="kyiv"?0.85:i==="ber"?0.9:i==="msk"?1.15:1}
Object.keys(XT).forEach(function(l){Object.assign(XT[l],{"ru": {"open": "Показать ▾", "rate": "Рейтинг клиентов", "rate_pay": "к оплате {0}%", "rivals": "Соперники", "bot": "бот", "you": "Ты", "online": "Онлайн-рейтинг", "daily": "День {0} подряд! Бонус +{1} $"}, "uk": {"open": "Показати ▾", "rate": "Рейтинг клієнтів", "rate_pay": "до оплати {0}%", "rivals": "Суперники", "bot": "бот", "you": "Ти", "online": "Онлайн-рейтинг", "daily": "День {0} поспіль! Бонус +{1} $"}, "en": {"open": "Show ▾", "rate": "Customer rating", "rate_pay": "pay {0}%", "rivals": "Rivals", "bot": "bot", "you": "You", "online": "Online ranking", "daily": "Day {0} in a row! Bonus +{1} $"}}[l])});
function rate(){return S.rate==null?4.5:S.rate}
function addRate(d){S.rate=Math.max(3,Math.min(5,rate()+d))}
function rateM(){return 1+(rate()-4.5)*0.2}
function rateText(){var p=Math.round((rateM()-1)*100);return "★ "+dec(rate(),2)+" · "+X("rate_pay",[(p>0?"+":"")+p])}

function L3(r,u,e){return S.lang==="uk"?u:S.lang==="en"?e:r}
function goalText(){var v=VEH.filter(function(v){return v.buy&&S.veh[v.id]!=="own"})[0];if(!v)return"";var left=vp(v).buy-S.money;
  return "🎯 "+t("v."+v.id+".n")+": "+(left>0?L3("ещё ","ще ","")+fmt(left)+" $"+L3(""," "," to go")+" · ≈"+fmt(Math.ceil(left/Math.max(1,trip().net)))+L3(" нажатий"," натискань"," taps"):L3("денег хватает","грошей вистачає","you can afford it"))}
function rivHTML(){var m=S.rk==="m",r5=Math.round(rate());
  var tab=function(id,n){return '<button class="b plain'+((S.rk||"o")===id?" sel":"")+'" data-act="rk:'+id+'">'+n+'</button>'};
  return '<div class="card"><b>'+X("rate")+'</b><div style="font-size:24px">'+"★★★★★".slice(0,r5)+"☆☆☆☆☆".slice(0,5-r5)+'</div><div>'+rateText()+'</div><div class="where">'+L3("Лучшее комбо","Найкраще комбо","Best combo")+": "+(S.best||0)+" · "+L3("Всего заработано","Усього зароблено","Total earned")+": "+fmt(S.total)+' $</div></div>'}
function daily(){var k=dkey(),d0=new Date().setHours(0,0,0,0);if(S.dl===k||(S.dlt&&d0<=S.dlt))return;S.dlt=d0;var y=new Date();y.setDate(y.getDate()-1);S.ds=S.dl===dkey(y)?(S.ds||0)+1:1;S.dl=k;
  var b=r10(netNow()*20*Math.min(7,S.ds),10);S.money+=b;S.total+=b;save();say(X("daily",[S.ds,fmt(b)]),false,4000)}
setTimeout(daily,1200);
var JOBS=[["job_near",5,30,3],["job_far",25,75,18],["job_frag",12,20,14]];
function jobStart(i){if(S.job)return;var j=JOBS[i];S.job={k:j[0],tg:j[1],n:0,end:Date.now()+j[2]*1000,rw:r10(netNow()*j[3],10)};save();jobDraw()}
function jobTrip(){var j=S.job;if(!j||Date.now()>j.end)return;if(++j.n>=j.tg){S.money+=j.rw;S.total+=j.rw;S.job=null;addRate(0.05);say(X("job_ok",[fmt(j.rw)]));snd("ach");jobDraw()}}
function jobHTML(){var j=S.job,o=S.jobOpen,h='<button class="jobt" data-act="jt" aria-expanded="'+!!o+'"><b>'+X("job")+'</b><span>'+(o?"▴":X("open"))+'</span></button>';
  if(j&&!o)return h+'<div class="where">'+j.n+" / "+j.tg+" · "+Math.max(0,Math.ceil((j.end-Date.now())/1000))+' s</div>';
  if(j)return h+'<div>'+X("job_prog",[X(j.k),j.n,j.tg,Math.max(0,Math.ceil((j.end-Date.now())/1000))])+'</div><div class="bar"><i style="width:'+(j.n/j.tg*100)+'%;background:var(--good)"></i></div>';
  if(o)JOBS.forEach(function(q,i){h+='<button class="b plain jobb" data-act="job:'+i+'"><b>'+X(q[0])+'</b> '+X("job_info",[q[1],q[2],fmt(r10(netNow()*q[3],10))])+'</button>'});return h}
var jobLast="";
function jobDraw(){var e=$("jobs");if(!e)return;var h=jobHTML();if(h!==jobLast||!e.innerHTML){e.innerHTML=h;jobLast=h}}
function km(a,b){var r=Math.PI/180,x=GEO[a],y=GEO[b];return 6371*Math.acos(Math.min(1,Math.sin(x[0]*r)*Math.sin(y[0]*r)+Math.cos(x[0]*r)*Math.cos(y[0]*r)*Math.cos((x[1]-y[1])*r)))}
function haulInfo(to){var d=km(cid(),to);return {sec:Math.round(60+d/40),rw:r10(netNow()*(30+d/50),10)}}
function haulStart(i){if(S.haul)return;var c=CITIES[i],h=haulInfo(c.id);S.haul={from:cid(),to:c.id,start:Date.now(),end:Date.now()+h.sec*1000,rw:h.rw};save();renderScreen()}
function haulText(){var h=S.haul;return h?X("haul_on",[X("n_"+h.to),fmtT(h.end-Date.now())]):""}
function setCity(){var r=document.documentElement;if(r.getAttribute("data-city")!==cid())r.setAttribute("data-city",cid())}
setInterval(function(){setCity();var h=S.haul,j=S.job;
  if(h&&Date.now()>=h.end){S.money+=h.rw;S.total+=h.rw;S.haul=null;say(X("haul_done",[X("n_"+h.to),fmt(h.rw)]),false,4000);snd("ach");save();if(screen==="map")renderScreen()}
  if(j&&Date.now()>j.end){S.job=null;addRate(-0.15);say(X("job_fail"),true)}
  jobDraw();var e=$("haulNow");if(e)e.textContent=haulText();if(screen==="map")marks()},500);
[["waw",4000,1000000,1.15,28,33,[52.23,21.01],["Варшава","Варшава","Warsaw"],["Уютные дворы: чаевые чаще на 5%","Затишні двори: чайові частіше на 5%","Cosy courtyards: tips 5% more often"]],
 ["ber",9000,2500000,1.22,30,35,[52.52,13.40],["Берлин","Берлін","Berlin"],["Велодорожки: энергии уходит на 10% меньше","Велодоріжки: енергії йде на 10% менше","Bike lanes: 10% less energy spent"]],
 ["rom",16000,6000000,1.27,32,37,[41.90,12.50],["Рим","Рим","Rome"],["Туристы: чаевые чаще на 10%","Туристи: чайові частіше на 10%","Tourists: tips 10% more often"]],
 ["par",30000,15000000,1.32,35,40,[48.86,2.35],["Париж","Париж","Paris"],["Дорогие заказы: оплата +10%","Дорогі замовлення: оплата +10%","Posh orders: +10% pay"]],
 ["lon",40000,22000000,1.34,36,42,[51.51,-0.13],["Лондон","Лондон","London"],["Туман и дожди: оплата +15% осенью","Туман і дощі: оплата +15% восени","Fog and rain: +15% pay in autumn"]]
].forEach(function(a){
  CITIES.push({id:a[0],need:a[1],price:a[2],m:a[3],lo:a[4],hi:a[5],n:a[7][0]});GEO[a[0]]=a[6];
  ["ru","uk","en"].forEach(function(l,i){XT[l]["n_"+a[0]]=a[7][i];XT[l]["p_"+a[0]]=a[8][i]});
});
var NEW=[["prg","Прага","Прага","Prague",50.08,14.43,"🍺","#a0522d","M10 60V34h14v26M28 34l8-20 8 20v26H28zM52 60V34l8-20 8 20v26M24 48h28"],
["vie","Вена","Відень","Vienna",48.21,16.37,"🎻","#7a4fa3","M10 60V34h70v26M10 34l35-20 35 20M22 60V40M34 60V40M46 60V40M58 60V40M70 60V40"],
["mad","Мадрид","Мадрид","Madrid",40.42,-3.70,"💃","#c0392b","M12 60V26h16v34M62 60V26h16v34M28 36h34M38 60V48a7 7 0 0 1 14 0v12M20 26V12M70 26V12"],
["ank","Анкара","Анкара","Ankara",39.93,32.86,"🫖","#b5452f","M8 60h74M16 60V34h58v26M16 34v-8h8v8M41 34v-8h8v8M66 34v-8h8v8"],
["cai","Каир","Каїр","Cairo",30.04,31.24,"🐪","#b8892b","M5 60L32 16 59 60M42 60L64 26 86 60M5 60h81"],
["was","Вашингтон","Вашингтон","Washington",38.91,-77.04,"🦅","#2f5d8a","M10 60V44h70v16M28 44V32h34v12M32 32q13-24 26 0M45 14V4"],
["pek","Пекин","Пекін","Beijing",39.90,116.40,"🐉","#c62828","M20 60V44h50v16M10 44q35-10 70 0M28 34h34M18 34q27-10 54 0M36 24q9-14 18 0"],
["sel","Сеул","Сеул","Seoul",37.57,126.98,"🏯","#00796b","M45 60V22M37 22h16v-8H37zM45 14V3M10 60q14-24 28 0M52 60q14-24 28 0"],
["tok","Токио","Токіо","Tokyo",35.68,139.69,"🌸","#d81b60","M24 60L42 4h6l18 56M32 36h26M28 48h34"],
["bsb","Бразилиа","Бразиліа","Brasília",-15.79,-47.88,"🦜","#2e7d32","M5 60h80M38 60V16h6v44M50 60V16h6v44M8 48q12 14 24 0M62 48q12-14 22 0"], ["ast","Астана","Астана","Astana",51.17,71.45,"🦅","#0097b2","M10 60h70M37 60l5-36M53 60l-5-36M45 24a10 10 0 1 0 .1 0M45 4V1"]];
NEW.forEach(function(a,i){
  CITIES.push({id:a[0],need:28000+i*3500,price:40000000+i*i*4000000+i*6000000,m:Math.round((1.37+i*.02)*100)/100,lo:36+i*2,hi:42+i*2,n:a[1]});
  GEO[a[0]]=[a[4],a[5]];
  ["ru","uk","en"].forEach(function(l,k){XT[l]["n_"+a[0]]=a[k+1];XT[l]["p_"+a[0]]=["Новая столица: оплата выше","Нова столиця: оплата вища","New capital: higher pay"][k]});
});
CITIES.forEach(function(c){c.price*=1.5});
CITIES.sort(function(a,b){return a.price-b.price});
var LM={waw:'<path d="M10 60V42h16v18M34 60V30h6V20h4V6h2v14h4v10h6v30M66 60V38h16v22"/>',
 ber:'<path d="M10 60V28h70v32M10 36h70M24 60V36M38 60V36M52 60V36M66 60V36M34 28V16h22v12"/>',
 rom:'<path d="M10 60V28q35-14 70 0v32M10 44h70M20 44v-8a5 6 0 0 1 10 0v8M40 44v-8a5 6 0 0 1 10 0v8M60 44v-8a5 6 0 0 1 10 0v8"/>',
 par:'<path d="M22 60Q40 40 43 6h4Q50 40 68 60M33 42h24M39 26h12"/>',
 lon:'<path d="M8 60V46h40v14M54 60V14l8-10 8 10v46M58 24h8M58 34h8"/>',
 talin:'<path d="M10 60V30l8-16 8 16v30M34 60V38h22v22M62 60V24l6-18 6 18v36"/>',
 kyiv:'<path d="M20 60V36h50v24M45 36V26M32 36a6 8 0 0 1 12 0M52 36a6 8 0 0 1 12 0M39 26a6 9 0 0 1 12 0z"/>',
 odesa:'<path d="M5 60h80M15 60l8-8h44l8 8M25 52l6-8h28l6 8M36 44V24h18v20M32 24l13-10 13 10z"/>',
 ny:'<path d="M8 60V30h14v30M26 60V18h10l3-12 3 12h8v42M56 60V26h12v34M76 60V34l5-12 5 12v26"/>',
 spb:'<path d="M10 60V42h70v18M45 42V26M37 42V30h16v12M41 30l4-24 4 24M18 60V50M30 60V50M60 60V50M72 60V50"/>',
 msk:'<path d="M5 60V46h80v14M34 46V24h22v22M38 24l7-18 7 18M45 6V2M14 46V34l5-10 5 10v12M66 46V34l5-10 5 10v12"/>'};
NEW.forEach(function(a){CLOOK[a[0]]=[a[7],a[6]];LM[a[0]]='<path d="'+a[8]+'"/>'});
function cityBadge(){return '<div class="citytag"><b>'+cn(city())+'</b><span>'+X("p_"+cid())+'</span></div>'}
var mapView="eu";
var VIEWS={eu:[1740,780,600,670],world:[900,700,2400,1320]};
function proj(g){return [(g[1]+180)*10,(180-Math.log(Math.tan(Math.PI/4+g[0]*Math.PI/360))*180/Math.PI)*10]}
var vb=null,dragged=false;
function marks(){var g=$("marks");if(!g)return;var u=vb[2]/360,h="";
  if(S.haul){var a=proj(GEO[S.haul.from]),b=proj(GEO[S.haul.to]),k=Math.min(1,(Date.now()-S.haul.start)/(S.haul.end-S.haul.start));
    h+='<path d="M'+a+'L'+b+'" stroke="#b3261e" stroke-width="'+2*u+'" stroke-dasharray="'+5*u+'"/><circle cx="'+(a[0]+(b[0]-a[0])*k)+'" cy="'+(a[1]+(b[1]-a[1])*k)+'" r="'+6*u+'" fill="#b3261e"/>'}
  CITIES.forEach(function(c,i){var p=proj(GEO[c.id]),here=city()===c,own=!c.price||(S.cities&&S.cities[c.id]),left=c.id==="talin"||c.id==="kyiv"&&vb[2]>800;
    h+='<g'+(!here&&(own||!needLeft(c)&&S.money>=c.price)?' data-act="city:'+i+'"':'')+'><circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(here?8:6)*u+'" fill="'+(here?"#ffc62b":own?"#0f9d63":"#fff")+'" stroke="#1c1c1a" stroke-width="'+2*u+'"/><text x="'+(p[0]+(left?-10:10)*u)+'" y="'+(p[1]+(c.id==="msk"||c.id==="vie"?16:4)*u)+'" text-anchor="'+(left?"end":"start")+'" font-size="'+12*u+'" font-weight="800" fill="#1c1c1a" stroke="#fff" stroke-width="'+3*u+'" paint-order="stroke">'+cn(c)+'</text></g>'});
  var lands='';[[46.3,1,"Франция","Франція","France"],[50.8,9.3,"Германия","Німеччина","Germany"],[53.3,-2.3,"Британия","Британія","Britain"],[40.2,-4,"Испания","Іспанія","Spain"],[43.6,11.5,"Италия","Італія","Italy"],[51,20,"Польша","Польща","Poland"],[49,32,"Украина","Україна","Ukraine"],[58,45,"Россия","Росія","Russia"],[39,-98,"США","США","USA"]].forEach(function(l){var q=proj(l);lands+='<text x="'+q[0]+'" y="'+q[1]+'" text-anchor="middle" font-size="'+11*u+'" letter-spacing="'+u+'" fill="#5d6b45" opacity=".8">'+L3(l[2],l[3],l[4])+'</text>'});
  var A=window.__ART||{},icons='';CITIES.forEach(function(c){var q=proj(GEO[c.id]),look=CLOOK[c.id],art=A[c.id]?'<g stroke="#4a3b35" stroke-width="1.5">'+A[c.id]+'</g>':'<g fill="'+look[0]+'" stroke="#fff" stroke-width="2">'+LM[c.id]+'</g>';
    icons+='<g pointer-events="none" transform="translate('+(q[0]-13*u)+','+(q[1]-26*u)+') scale('+.29*u+')">'+art+'</g>'});
  g.innerHTML=lands+h+icons}
function setVB(){var w=Math.max(120,Math.min(1600,vb[2])),k=w/vb[2];vb[0]+=(vb[2]-w)/2;vb[1]+=vb[3]*(1-k)/2;vb[2]=w;vb[3]*=k;
  vb[0]=Math.max(400-w/2,Math.min(2600-w/2,vb[0]));vb[1]=Math.max(500-vb[3]/2,Math.min(1900-vb[3]/2,vb[1]));
  var v=$("map").firstChild;v.setAttribute("viewBox",vb.join(" "));marks()}
function zoom(k){vb=[vb[0]+vb[2]*(1-k)/2,vb[1]+vb[3]*(1-k)/2,vb[2]*k,vb[3]*k];setVB()}
function drawMap(){var el=$("map");if(!el)return;var col={o:"#cfe0a8",u:"#f2d76b",r:"#dcc3a3",a:"#bfd796"};
  if(!vb)vb=VIEWS[mapView].slice();
  var h='<svg width="100%" height="100%" preserveAspectRatio="xMidYMid slice">';
  ["o","u","r","a"].forEach(function(k){h+='<path d="'+LAND[k]+'" fill="'+col[k]+'" stroke="#6f6a5c" stroke-width="1" vector-effect="non-scaling-stroke"/>'});
  el.innerHTML=h+'<g id="marks"></g></svg>';setVB();
  var P={},n=0;
  el.onpointerdown=function(e){if(!n)dragged=false;P[e.pointerId]=[e.clientX,e.clientY];n=Object.keys(P).length};
  el.onpointermove=function(e){var o=P[e.pointerId];if(!o)return;var dx=e.clientX-o[0],dy=e.clientY-o[1];
    if(!dragged&&Math.abs(dx)+Math.abs(dy)<6&&n<2)return;dragged=true;try{el.setPointerCapture(e.pointerId)}catch(x){}
    var ids=Object.keys(P),sc=Math.max(el.clientWidth/vb[2],el.clientHeight/vb[3]);
    if(ids.length>1){var q=P[ids[0]==e.pointerId?ids[1]:ids[0]],d0=Math.hypot(o[0]-q[0],o[1]-q[1]),d1=Math.hypot(e.clientX-q[0],e.clientY-q[1]);if(d0&&d1)zoom(d0/d1)}
    else{vb[0]-=dx/sc;vb[1]-=dy/sc;setVB()}
    P[e.pointerId]=[e.clientX,e.clientY]};
  el.onpointerup=el.onpointercancel=el.onpointerleave=function(e){delete P[e.pointerId];n=Object.keys(P).length};
  el.onwheel=function(e){e.preventDefault();zoom(e.deltaY>0?1.15:0.87)}}
function renderScreen(){renderScreen0();if(screen==="map")drawMap()}
function renderScreen0(){
  var h='<div class="screen-in">';
  if(screen==="menu"){
    var tile=function(i,label,sub,act){return '<button class="nm-tile" data-act="'+act+'"><i aria-hidden="true">'+i+'</i><b>'+label+'</b>'+(sub?'<small>'+sub+'</small>':'')+'</button>'};
    h+='<div class="nm"><div class="nm-head"><span>'+t("menu.title")+'</span>'+(S.started?'<button class="nm-x" data-act="start" aria-label="'+t("menu.cont")+'">✕</button>':'')+'</div><div class="nm-body">'+
      (S.started?'':'<p>'+t("menu.sub")+'</p>')+
      '<button class="nm-go" data-act="start">'+(S.started?t("menu.cont"):t("menu.start"))+'</button><div class="nm-grid">'+
      tile("🏅",t("menu.ach"),Object.keys(S.ach).length+" / "+ACH.length,"screen:ach")+tile("🏆",X("top"),"","screen:top")+tile("⚙️",t("menu.set"),"","screen:set")+'<button class="nm-tile nm-wide" data-st="story"><i aria-hidden="true">📖</i><b>'+L3("Сюжет","Сюжет","Story")+'</b></button>'+'</div>'+
      (window.__donate?'<button class="nm-don" data-act="donate">'+t("don.btn")+'</button>':'')+'</div></div>';
  }
  if(screen==="map")h+=mapHTML();
  if(screen==="top")h+=topHTML();
  if(screen==="set"){
    h+='<div class="sbar"><h2 style="margin:0">'+t("menu.set")+'</h2><button class="b plain" style="flex:none;min-width:96px" data-act="screen:menu">'+t("back")+'</button></div>'+
      '<div class="card"><h3>'+t("set.lang")+'</h3><div class="cols3">'+langBtn("uk","Українська")+langBtn("en","English")+langBtn("ru","Русский")+'</div></div>'+
      window.gfxCard()+togRow(t("set.music"),"musChk",S.music)+togRow(t("set.sound"),"sndChk",S.sound)+togRow(L3("Звуки города","Звуки міста","City sounds"),"ambChk",!!window.__ambOn)+togRow(L3("Мат 18+","Мат 18+","Swearing 18+ (Russian)"),"adultChk",!!S.adult)+
      (window.__saveRow?window.__saveRow():'')+'<button class="b main" id="supBtn">💬 '+L3("Поддержка","Підтримка","Support")+'</button>'+'<button class="b plain" id="resetBtn" data-act="reset">'+t("set.reset")+'</button>';
  }
  if(screen==="ach"){
    var n=Object.keys(S.ach).length;
    h+='<div class="sbar"><h2 style="margin:0">'+t("a.title")+'</h2><button class="b plain" style="flex:none;min-width:96px" data-act="screen:menu">'+t("back")+'</button></div><div class="muted mono">'+t("a.count",[n,ACH.length])+'</div><div class="list">';
    ACH.forEach(function(a){var d=S.ach[a[0]];h+='<div class="card ach'+(d?" done":"")+'"><div class="top"><h3>'+t("a."+a[0]+".n")+'</h3><span class="pill">'+(d?"✓":"—")+'</span></div><p>'+t("a."+a[0]+".d")+'</p></div>'});
    h+='</div>';
  }
  $("screen").innerHTML='<div class="wrap" style="padding-top:0">'+h+'</div>';
  document.documentElement.setAttribute("data-season",season().id);
  var sp=$("supBtn");if(sp)sp.addEventListener("click",openSupport);
  var mc=$("musChk");if(mc)mc.addEventListener("change",function(e){S.music=e.target.checked;if(S.music)musicStart();else musicStop();save()});
  var sc=$("sndChk");if(sc)sc.addEventListener("change",function(e){S.sound=e.target.checked;if(S.sound)snd("buy");save()});
  var am=$("ambChk");if(am)am.addEventListener("change",function(e){if(window.__ambClick&&e.target.checked!==!!window.__ambOn)window.__ambClick()});
  var vc=$("voiceChk");if(vc)vc.addEventListener("change",function(e){S.voice=e.target.checked;if(S.voice)speak(t("cu.0"),1.15,1.1);else{try{window.speechSynthesis.cancel()}catch(x){}}save()});
  window.scrollTo(0,0);
}
/* Поддержка: сюда вставить ссылку на бота, например https://t.me/имя_бота?start=support */
var SUPPORT_URL="https://tight-salad-f8a8rysak-top.dimau4804.workers.dev/bot";
function openSupport(){
  var tg=window.Telegram&&window.Telegram.WebApp,b=this;
  var fail=function(){b.textContent=L3("Откройте игру через бота и попробуйте снова","Відкрийте гру через бота і спробуйте знову","Open the game via the bot and try again")};
  if(!tg||!tg.initData||!tg.openTelegramLink){fail();return}
  fetch(SUPPORT_URL).then(function(r){return r.json()}).then(function(d){if(!d.url)throw 0;tg.openTelegramLink(d.url);if(tg.close)tg.close()}).catch(fail);
}
function applyLang(){
  document.documentElement.lang=S.lang;window.__L3=L3;setTimeout(function(){document.dispatchEvent(new Event("applang"))},0);
  var els=document.querySelectorAll("[data-t]");for(var i=0;i<els.length;i++)els[i].textContent=t(els[i].getAttribute("data-t"));
  $("burger").setAttribute("aria-label",t("menu.open"));
  lastSi=-1;
  if(screen)renderScreen();else renderTab();
  update();
}

/* ---------- Обновление без перерисовки ---------- */
function ss(a,b,x){x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)}
function update(){
  if(screen)return;
  syncSeason();var s=season(),tr=trip(),v=vehicle();
  $("rseason").innerHTML="<i>"+["❄️","🌸","☀️","🍂"][S.si]+"</i>"+t("s."+s.id+".n")+"<br>"+gameDate().toLocaleDateString(L3("ru-RU","uk-UA","en-GB"),{day:"numeric",month:"short"});
  document.documentElement.setAttribute("data-season",s.id);
  var lt=$("lvlText");if(lt){lt.textContent=lvlText();$("lvlBar").style.width=lvlPct()+"%";$("chLine").textContent=chText()}
  var cn=$("chNow");if(cn)cn.textContent=chText();
  var rc=$("rainChip");if(rc)rc.textContent={ru:"Дождь: +15% к заказу, сил −25%",uk:"Дощ: +15% до замовлення, сил −25%",en:"Rain: +15% pay, −25% energy use"}[S.lang]||"";
  if(lastSi!==S.si){$("seasons").innerHTML=SEASONS.map(function(x,i){return '<span class="'+(i===S.si?"on":"")+'">'+t("s."+x.id+".n")+'</span>'}).join("");lastSi=S.si}
  $("money").textContent=shortSum(S.money);$("cityLine").textContent=X("n_"+cid());
  $("dayLabel").textContent=t("day",[S.day]);
  $("temp").textContent=(s.temp>0?"+":"−")+Math.abs(s.temp)+"°";$("rateBtn").textContent="★ "+dec(rate(),2);
  $("dayBar").style.width=(S.dayT/DAY*100)+"%";
  var miss=missing(),fit=$("fit"),hint=t("s."+s.id+".h");
  var dn=$("dayNum");dn.textContent=miss.length?"⚠️ "+L3("Одежда","Одяг","Clothes")+" "+Math.round(outfit()*100)+"%":"✅ "+L3("Одет по сезону","Вдягнений за сезоном","Dressed for the season");dn.className=miss.length?"chip bad":"chip ok";
  if(miss.length){fit.className="fit bad";fit.innerHTML=t("fitMiss",[hint,"<b>"+Math.round(outfit()*100)+"%</b>",miss.map(function(c){return t("c."+c.id).toLowerCase()}).join(", ")]).replace("%</b>%","%</b>")}
  else{fit.className="fit ok";fit.innerHTML=t("fit",[hint,"100"]).replace(/100%/,"<b>100%</b>")}
  if(S.tab==="orders"&&$("tapPay")){
    var vk=S.cur+((S.paint||{})[S.cur]||"");if(lastVeh!==vk){lastVeh=vk;$("scene").dataset.veh=S.cur;$("courier").innerHTML=sprite(S.cur)}
    var ph=S.dayT/DAY,night=0.5*ss(0.62,1,ph)+0.22*(1-ss(0,0.14,ph));
    $("night").style.opacity=night.toFixed(3);
    $("scene").style.setProperty("--lit",night>0.1?Math.min(1,(night-0.1)/0.22).toFixed(2):"0");
    $("tapPay").textContent=S.exh?(window.restText?window.restText():t("tap.rest")):t("tapPay",[fmtD(tr.net)]);$("tap").disabled=!!S.exh;
    $("enBar").style.width=(S.energy/maxEnergy()*100)+"%";$("enPct").textContent=Math.ceil(S.energy/maxEnergy()*100-.5)+"%";$("enBar").style.background=S.exh?"var(--bad)":"";
    applyMood();$("boostLine").textContent=boostM()>1?t("bo.line",[String(S.boost.m).replace(".",S.lang==="en"?".":","),Math.ceil(S.boost.t)]):"";$("tap").classList.toggle("boost",boostM()>1);
    $("strikeLine").textContent=S.strikes>0?t("cl.strikes",[S.strikes,3]):"";$("penLine").textContent=S.pen&&S.pen.d>0?t("pen",[Math.round((1-S.pen.m)*100),S.pen.d]):"";
    var chk=$("autoChk"),un=autoUnlocked();chk.disabled=!un;chk.checked=!!S.auto&&un;
    $("autoSub").textContent=!un?t("auto.lock",[AUTO_UNLOCK,fmt(S.total)]):S.auto?t("auto.on",[dec(autoInterval(),1)]):t("auto.off");
    $("whereLine").textContent=S.auto&&S.exh?t("rest"):S.exh?t("tired"):(v.fuel?t("viaFuel",[t("v."+v.id+".n"),fmtD(tr.fuel)]):t("via",[t("v."+v.id+".n")]));
  }
  if($("sOrders")){$("sOrders").textContent=fmt(S.orders);$("sBag").textContent=tr.cap;$("sTip").textContent=Math.round(tipChance()*100)+"%";
    $("goalLine").textContent=goalText();$("gearLine").textContent=(function(){var n=GEAR.filter(gearOn).map(function(g){return t("g."+g.id+".n").toLowerCase()});return n.length?t("g.on",[n.join(", ")]):""})()}
  $("tabQ").classList.toggle("dot",qClaimable());
  if(S.tab==="q")updateQuestUI();
  var bs=document.querySelectorAll("#view [data-cost]");
  for(var i=0;i<bs.length;i++){
    var rv=bs[i].getAttribute("data-req"),okr=rv?reqMet(vById(rv)):true;
    bs[i].disabled=S.money<Number(bs[i].getAttribute("data-cost"))||!okr;
  }
  var rs=document.querySelectorAll("#view .req");
  for(var j=0;j<rs.length;j++)rs[j].classList.toggle("ok",reqOk(rs[j].getAttribute("data-rk"),Number(rs[j].getAttribute("data-rn"))));
}

/* ---------- Действия ---------- */
var resetT;
document.addEventListener("click",function(e){
  var el=e.target.closest("[data-act]");if(!el||el.disabled)return;
  var a=el.getAttribute("data-act").split(":"),k=a[0],id=a[1];
  if(dragged){dragged=false;if(el.closest("#map"))return}if(k==="view"){mapView=id;vb=null;drawMap();return}if(k==="zoom"){zoom(id==="in"?0.7:1.4);return}if(k==="haul"){haulStart(+id);return}if(k==="jt"){S.jobOpen=!S.jobOpen;save();jobDraw();return}if(k==="job"){S.jobOpen=false;jobStart(+id);return}if(k==="rk"){S.rk=id;save();if(screen)renderScreen();else renderTab();return}if(k==="cseg"){S.cseg=id;save();renderTab();return}if(k==="screen"&&id==="top"){S.tab="city";S.cseg="top";setScreen(null);save();return}
  if(k==="city"){cityClick(+id);return}
  if(k==="ch"){chStart(+id);return}
  if(k==="ev"){
    if(modal){var o=modal.opts[Number(id)];
      if(o&&Date.now()-modalAt>600&&(!o.cost||S.money>=o.cost)){var mk=modal.kind;if(o.fn()==="keep")return;if(mk!=="bonus")qAdd("ev",1);modal=null;var md=$("modal");md.hidden=true;md.innerHTML="";renderTab();checkAch();save()}}
    return}
  if(k==="start"){S.started=true;save();setScreen(null);return}
  if(k==="donate"){if(window.__donate)window.__donate();return}
  if(k==="screen"){setScreen(id);return}
  if(k==="lang"){S.lang=id;S.langPick=true;save();applyLang();return}
  if(k==="tab"){S.tab=id;renderTab();window.scrollTo(0,0);save();return}
  if(k==="reset"){
    if(el.dataset.arm){var L=S.lang,so=S.sound,mu=S.music;S=fresh();S.ruSet=true;S.lang=L;S.langPick=true;S.sound=so;S.music=mu;try{localStorage.removeItem(KEY)}catch(x){}lastSi=-1;qInit();save();say(t("reset.done"));setScreen("menu");return}
    el.dataset.arm="1";el.textContent=t("set.reset2");clearTimeout(resetT);
    resetT=setTimeout(function(){el.textContent=t("set.reset");delete el.dataset.arm},4000);return}
  if(k==="up"){
    var u=id==="shoes"?SHOES:UP.filter(function(x){return x.id===id})[0];
    var c=cost(u,S.lv[id]);if(S.money>=c&&S.lv[id]<u.max){S.money-=c;S.lv[id]++;qAdd("up",1);snd("buy");if(id==="stam")S.energy=Math.min(S.energy+8,maxEnergy())}
  }
  var v=vById(id);if(v)v=Object.assign({},v,vp(v));
  if(k==="rent"&&v&&!S.veh[id]&&reqMet(v)&&S.money>=v.rent+v.dep){S.money-=v.rent+v.dep;S.dep[id]=v.dep;S.veh[id]="rent";S.cur=id;S.f[id]=true;say(t("rentStart",[t("v."+id+".n"),fmt(v.rent),fmt(v.dep)]));snd("buy")}
  if(k==="buy"&&v&&S.veh[id]!=="own"&&reqMet(v)){var bc=S.veh[id]==="rent"?Math.max(0,v.buy-(S.dep[id]||0)):v.buy;
    if(S.money>=bc){S.money-=bc;S.dep[id]=0;S.veh[id]="own";S.cur=id;S.f[id]=true;say(t("bought",[t("v."+id+".n")]));snd("buy")}}
  if(k==="tune"&&v&&S.veh[id]==="own"&&vl(id)<TMAX){var tc=tcost(id);if(S.money>=tc){S.money-=tc;S.vlv[id]=vl(id)+1;qAdd("up",1);snd("buy");say(t("tune.done",[t("v."+id+".n"),S.vlv[id]]))}}
  if(k==="qclaim"&&S.q){var cq=allQ().filter(function(x){return x.id===id})[0];if(cq)claimQ(cq)}
  if(k==="buysk"){var p=SKX[id]&&SKX[id][3];if(p&&!S.skins[id]&&S.money>=p){S.money-=p;S.skins[id]=true;S.skin=id;snd("buy")}}
  if(k==="skin"&&S.skins[id])S.skin=id;
  if(k==="gear"){var gg=GEAR.filter(function(x){return x.id===id})[0];if(gg&&!S.gear[id]&&S.money>=gg.cost){S.money-=gg.cost;S.gear[id]=true;snd("buy");say(t("g.got",[t("g."+id+".n")]))}}
  if(k==="ride"&&v&&S.veh[id]){S.cur=id;S.f[id]=true}
  if(k==="return"&&v&&S.veh[id]==="rent"){var d=S.dep[id]||0;S.money+=d;S.dep[id]=0;S.veh[id]=null;if(S.cur===id)S.cur="foot";if(d)say(t("depBack",[fmt(d)]))}
  if(k==="fix"){var fx=CLOTH.filter(function(x){return x.id===id})[0];if(fx&&S.clothes[id]&&S.money>=fixCost(fx)){S.money-=fixCost(fx);S.wear[id]=0;snd("buy")}}
  if(k==="cloth"){var cl=CLOTH.filter(function(x){return x.id===id})[0];if(cl&&cl.season===season().id&&!S.clothes[id]&&S.money>=clothCost(cl)){S.money-=clothCost(cl);S.clothes[id]=true;if(S.wear)S.wear[id]=0;if(S.clothes.jacket&&S.clothes.gloves)S.f.warm=true;snd("buy")}}
  renderTab();checkAch();save();
});

/* ---------- Цикл ---------- */
var prev=performance.now(),sv=0,ac=0,carT=2,callT=150+Math.random()*60;
setInterval(function(){
  var now=performance.now(),dt=Math.min((now-prev)/1000,1);prev=now;
  chCheck();
  if(screen||modal||paused()){if(S.job)S.job.end+=dt*1000;return}
  S.energy=Math.min(maxEnergy(),S.energy+(Date.now()-restTap<1500?0:1)*(maxEnergy()/30)*(season().id==="summer"?0.8:1)*Math.max(0.7,outfit())*(1+0.2*flatLv())*(1+.15*(S.bed||0))*(1+skinB("en"))*dt);
  if(S.exh&&S.energy>=maxEnergy()*0.35)S.exh=false;
  if(S.boost){S.boost.t-=dt;if(S.boost.t<=0){S.boost=null;}}
  if(S.auto&&autoUnlocked()){S.autoT+=dt;var iv=autoInterval();if(S.autoT>=iv){if(doTrip(0.7,null,null,true))S.autoT=0;else S.autoT=iv}}
  S.dayT+=dt;if(S.dayT>=DAY){S.dayT-=DAY;endDay()}
  locT+=dt;if(locT>=LOCSEC){locT=0;nextLocation()}
  carT-=dt;if(carT<=0){carT=2.5+Math.random()*4;if(S.tab==="orders")spawnCar()}
  if(tapping())evT-=dt;if(evT<=0&&tapping()&&calmEv()&&(lastEv=Date.now())){evT=210+Math.random()*180;if(!S.quiet&&S.started&&S.total>=150)spawnEvent()}
  if(tapping())callT-=dt;if(callT<=0&&tapping()&&calmEv()&&(lastEv=Date.now())){callT=390+Math.random()*300;if(!S.quiet&&S.started&&S.total>=300&&!modal)spawnCall()}
  if(tapping())bT-=dt;if(bT<=0&&tapping()&&calmEv()&&(lastEv=Date.now())){bT=250+Math.random()*200;if(S.started&&S.total>=100&&!S.boost&&!modal)spawnBonus()}
  cliT-=dt;if(cliT<=0){cliT=6+Math.random()*4;if(S.tab==="orders"&&!clientT)swapClient()}
  ac+=dt;if(ac>=1){ac=0;checkAch();if(qInit()&&S.tab==="q")renderTab()}
  sv+=dt;if(sv>=5){sv=0;save()}
  update();
},100);

S.ruSet=true
S.started=true;qInit();setScreen(null);
applyLang();
/* === Новое: отклик на клик, полоска цели, награды за уровень, улица === */
(function(){
  var st=document.createElement("style");
  st.textContent=".fx2{position:fixed;z-index:20;pointer-events:none;font-size:22px;animation:fx2 .7s ease-out forwards}@keyframes fx2{to{transform:translate(var(--x),var(--y)) rotate(180deg);opacity:0}}.pop2{animation:pop2 .18s}@keyframes pop2{50%{transform:scale(.94) translateY(4px)}}.walk{position:absolute;bottom:40px;right:-40px;z-index:2;font-size:22px;pointer-events:none;animation:pass linear forwards}";
  document.head.appendChild(st);
  function burst(x,y,icons,n,d){
    for(var i=0;i<n;i++){
      var e=document.createElement("span");e.className="fx2";e.textContent=icons[i%icons.length];
      e.style.left=x+"px";e.style.top=y+"px";
      e.style.setProperty("--x",(Math.random()*2-1)*d+"px");e.style.setProperty("--y",-(40+Math.random()*d)+"px");
      document.body.appendChild(e);setTimeout(e.remove.bind(e),700);
    }
  }
  function buzz(){
    if(typeof quietOn==="function"&&quietOn())return;
    try{var h=window.Telegram&&Telegram.WebApp&&Telegram.WebApp.HapticFeedback;
      if(h&&Telegram.WebApp.platform!=="unknown")h.impactOccurred("light");else if(navigator.vibrate)navigator.vibrate(15)}catch(e){}
  }
  document.addEventListener("pointerdown",function(e){
    var b=e.target.closest&&e.target.closest("#tap");if(!b||b.disabled)return;
    b.classList.remove("pop2");void b.offsetWidth;b.classList.add("pop2");
    buzz();
  },true);
  setInterval(function(){
    var g=$("goalLine"),v=VEH.filter(function(v){return v.buy&&S.veh[v.id]!=="own"})[0];
    if(g){
      var bar=$("goalBar");
      if(!bar){bar=document.createElement("div");bar.id="goalBar";bar.className="bar";bar.innerHTML="<i></i>";g.after(bar)}
      bar.hidden=!v;
      if(v)bar.firstChild.style.width=Math.max(0,Math.min(100,S.money/vp(v).buy*100))+"%";
    }
    var n=lvl();
    if(S.lvSeen===undefined)S.lvSeen=n;
    if(n>S.lvSeen&&!modal&&!$("lvWin")&&!$("xPop")&&!$("tut")){
      var bonus=n*100;S.lvSeen=n;S.money+=bonus;save();
      say("🎉 "+L3("Уровень ","Рівень ","Level ")+n+"! +"+fmt(bonus)+" $",false,4000);
    }
  },300);
  setInterval(function(){
    var sc=$("scene");if(!sc||document.hidden||sc.querySelector(".walk"))return;
    var p=document.createElement("span");p.className="walk";p.innerHTML=vol(walkerSvg());
    p.style.animationDuration=(5+Math.random()*3)+"s";sc.appendChild(p);
    p.addEventListener("animationend",function(){p.remove()});
  },4000);
})();
/* === Комбо, рейтинг, бонус за вход, коллекция, питомец, комната === */
(function(){
  var T=function(r,u,e){return L3(r,u,e)};
  var PETS={"🐈":[1500,10],"🐕":[4000,20],"🐢":[9000,25],"🦜":[15000,30]};
  var ROOM={"🪴":300,"🛋️":1500,"🖼️":2500,"📺":5000,"🎮":9000,"🐠":15000,"🕰️":4000,"📚":7000,"🎉":25000,"🎄":3000};
  var BOX=["💎","🏺","🧸","🎸","👑","🗿","🛸","🦄"];
  var combo=0,last=0,fever=0;
  var st=document.createElement("style");
  st.textContent="#bag{position:fixed;right:12px;bottom:110px;z-index:8;width:52px;height:52px;border-radius:50%;border:2px solid var(--fg);background:var(--surface);font-size:24px}body.inscreen #bag{display:none}#xline{font:700 13px var(--f-mono);text-align:center}.gbox{border:1.5px solid var(--line);border-radius:12px;padding:10px;text-align:center}.ggrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0}.ggrid.four{grid-template-columns:repeat(4,1fr)}.ggrid button{height:64px;font-size:30px;border:2px solid var(--line);border-radius:12px;background:var(--surface);touch-action:manipulation}.pet{position:absolute;left:2px;bottom:12px;z-index:3;font-size:24px;transform:scaleX(-1)}.shop{display:flex;flex-wrap:wrap;gap:6px}.shop button{flex:1 0 28%;min-height:54px;border:1.5px solid var(--line);border-radius:10px;background:var(--surface)}.shop button.on{border-color:var(--good);border-width:3px}";
  document.head.appendChild(st);
  function mult(){return 1+Math.min(2,Math.floor(combo/10)*.5)}
  function popup(title,text){
    var o=$("xPop");if(o)o.remove();
    var w=document.createElement("div");w.id="xPop";w.className="topnote";w.setAttribute("role","status");
    w.innerHTML='<b>'+title+'</b><span>'+text+'</span>';document.body.appendChild(w);snd("ach");
    setTimeout(function(){w.remove()},3500);
  }
  document.addEventListener("pointerdown",function(e){
    var b=e.target.closest&&e.target.closest("#tap");if(!b||b.disabled)return;
    var before=S.money;
    setTimeout(function(){
      var pay=S.money-before;if(pay<=0)return;
      var now=Date.now();if(now-last<70)return;combo=now-last<900?combo+1:0;last=now;S.best=Math.max(S.best||0,combo+1);
      var p=PETS[S.x.pet],m=mult()*(1+((p?p[1]:0)+roomBonus())/100),x=S.x;
      x.n++;
      if(combo>=30&&now>fever+60000){fever=now+15000;popup(T("🔥 Час пик!","🔥 Година пік!","🔥 Rush hour!"),T("15 секунд двойной оплаты","15 секунд подвійної оплати","Double pay for 15 seconds"));snd("ach")}
      if(now<fever)m*=2;
      if(x.n%15===0&&rate()>=4.5){m*=5;floatText("VIP ×5",e.clientX,e.clientY,true)}
      S.money+=Math.round(pay*(m-1));
      var left=BOX.filter(function(i){return x.col.indexOf(i)<0});
      if(left.length&&Math.random()<1/150){
        var it=rnd(left);x.col.push(it);
        var all=left.length===1;if(all)S.money+=5000;
        popup(T("Редкая посылка!","Рідкісна посилка!","Rare parcel!"),it+(all?" +5000 $":""));
      }
      update();
    },0);
  },true);
  var RB={"🪴":1,"🎄":2,"🛋️":2,"🖼️":2,"🕰️":3,"📚":4,"📺":4,"🎮":5,"🐠":7,"🎉":9};
  function roomBonus(){return S.x.room.reduce(function(a,k){return a+(RB[k]||0)},0)}
  var TVI='<svg class="tvi" viewBox="0 0 48 36" aria-label="TV"><rect x="1" y="1" width="46" height="29" rx="3" fill="#15171c"/><rect x="3" y="3" width="42" height="25" rx="1.5" fill="#2f8cff"/><path d="M3 28 17 13l9 9 6-6 13 12z" fill="#143a7a"/><circle cx="35" cy="10" r="4" fill="#ffd45c"/><path d="M22 30h4v3h8v2H14v-2h8z" fill="#8b919c"/></svg>';
  function shop(){
    var x=S.x,NM={"🐈":["Кот","Кіт","Cat"],"🐕":["Пёс","Пес","Dog"],"🐢":["Черепаха","Черепаха","Turtle"],"🦜":["Попугай","Папуга","Parrot"],"🪴":["Растение","Рослина","Plant"],"🛋️":["Диван","Диван","Sofa"],"🖼️":["Картина","Картина","Picture"],"📺":["Телевизор","Телевізор","TV"],"🎮":["Приставка","Приставка","Console"],"🐠":["Аквариум","Акваріум","Aquarium"],"🕰️":["Часы","Годинник","Clock"],"📚":["Книги","Книги","Books"],"🎉":["Гирлянда","Гірлянда","Party"],"🎄":["Ёлка","Ялинка","Tree"]};
    var h=function(k,label,on){
      var bon=(label.match(/\+\d+%/)||[""])[0],rest=label.replace(bon,"").replace("·","").trim(),price=ROOM[k]||(PETS[k]&&PETS[k][0]),n=NM[k],own=rest===""||rest==="✓";
      return '<button data-k="'+k+'" class="it2'+(on?" on":"")+(!own&&S.money<price?" poor":"")+'"><em>'+bon+'</em><i>'+(k==="📺"?TVI:k)+'</i><b>'+(n?T(n[0],n[1],n[2]):"")+'</b><small>'+(own?(on?"✓":T("Выбрать","Обрати","Choose")):rest)+'</small></button>'};
    var f=flatLv(),nx=FLATS[f+1],flat='<b>'+T("Жильё","Житло","Home")+': '+flatName(f)+'</b><p>'+T("Отдых быстрее на ","Відпочинок швидший на ","Rest is faster by ")+f*20+'%</p>'+(nx?'<div class="shop"><button data-k="flat">🏠 '+flatName(f+1)+'<br><small>'+fmt(nx[0])+' $ · +20%</small></button></div>':'');
    return '<div class="bp"><h3>🎒 '+T("Рюкзак","Рюкзак","Backpack")+'</h3>'+flat+'<p>★ '+dec(rate(),2)+' · '+T("VIP-заказы от 4.5","VIP-замовлення від 4.5","VIP orders from 4.5")+'</p><b>'+T("Коллекция","Колекція","Collection")+'</b><div class="col">'+BOX.map(function(i){var g=x.col.indexOf(i)>=0;return '<span class="slot'+(g?" got":"")+'">'+(g?i:"?")+"</span>"}).join("")+'</div><b>'+T("Питомец","Улюбленець","Pet")+'</b><div class="shop">'+Object.keys(PETS).map(function(k){return h(k,(x.pets.indexOf(k)<0?fmt(PETS[k][0])+" $ · ":"")+"+"+PETS[k][1]+"%",x.pet===k)}).join("")+'</div><b>'+T("Комната","Кімната","Room")+": +"+roomBonus()+"% "+T("к заказам","до замовлень","to order pay")+'</b><div class="shop">'+Object.keys(ROOM).map(function(k){var own=x.room.indexOf(k)>=0;return h(k,(own?"✓ ":fmt(ROOM[k])+" $ · ")+"+"+RB[k]+"%",own)}).join("")+'</div>'+gameBlock()+'<button class="tap" data-close style="min-height:56px;flex:0 0 auto">OK</button></div>';
  }
  /* === Приставка + телевизор: мини-игры и «Азарт геймера» === */
  var GSEC=60,GWAIT=300000;
  function hasTv(){return S.x.room.indexOf("📺")>=0}
  function hasPad(){return S.x.room.indexOf("🎮")>=0}
  function gameWait(){return Math.max(0,Math.ceil(((S.gameAt||0)+GWAIT-Date.now())/1000))}
  function mmss(s){return Math.floor(s/60)+":"+("0"+s%60).slice(-2)}
  function bonusText(){return T("«Азарт геймера»: "+GSEC+" секунд заказы не тратят силы, плюс деньги","«Азарт геймера»: "+GSEC+" секунд замовлення не витрачають сили, плюс гроші","Gamer Rush: orders cost no energy for "+GSEC+" seconds, plus cash")}
  function gameBlock(){
    var h='<div class="gbox"><b>'+TVI+' + 🎮 '+T("Мини-игры","Міні-ігри","Mini-games")+'</b><p>'+T("Награда за победу: ","Нагорода за перемогу: ","Reward for winning: ")+bonusText()+'. '+T("Раз в 5 минут.","Раз на 5 хвилин.","Once every 5 minutes.")+'</p>';
    if(!hasTv()||!hasPad())return h+'<p>🔒 '+T("Купи в комнате: ","Купи в кімнаті: ","Buy for your room: ")+(hasTv()?"":TVI+" ")+(hasPad()?"":"🎮")+'</p></div>';
    var w=gameWait();
    return h+(w?'<p>⏳ '+T("Следующая награда через ","Наступна нагорода через ","Next reward in ")+mmss(w)+'. '+T("Играть можно и сейчас.","Грати можна й зараз.","You can still play.")+'</p>':'')+
      '<div class="shop"><button data-k="g1">📦<br><small>'+T("Лови посылки","Лови посилки","Catch parcels")+'</small></button><button data-k="g2">🃏<br><small>'+T("Найди пары","Знайди пари","Find pairs")+'</small></button></div></div>';
  }
  function gameWin(){
    if(gameWait())return T("Победа! Награда пока перезаряжается.","Перемога! Нагорода ще перезаряджається.","You won! The reward is still recharging.");
    var m=r10(netNow()*20,10);S.money+=m;S.total+=m;S.gameAt=Date.now();S.gamer=GSEC;S.energy=maxEnergy();S.exh=false;
    snd("ach");save();update();
    return "🎮 "+T("Азарт геймера! ","Азарт геймера! ","Gamer Rush! ")+"+"+fmt(m)+" $";
  }
  function playGame(kind){
    if($("xPlay")||!hasTv()||!hasPad())return;
    var one=kind==="g1",w=document.createElement("div");w.id="xPlay";w.className="modal";
    var name=one?"📦 "+T("Лови посылки","Лови посилки","Catch parcels"):"🃏 "+T("Найди пары","Знайди пари","Find pairs");
    w.innerHTML='<div class="evcard" role="dialog" aria-modal="true"><div class="tv"><div class="scr '+(one?"gsky":"table")+'"><h3>'+name+'</h3><div class="hud"><b class="gmsg"></b><b class="gt"></b></div><div class="gbar"><i></i></div><div class="fld '+(one?"ghouse":"deck")+'"></div><div class="res" hidden><p aria-live="polite"></p><button type="button" class="again">'+T("Ещё раз","Ще раз","Play again")+'</button></div></div><div class="foot"><span></span><em>RYSAK·TV</em><span></span></div></div><div class="pad"><i class="cross"></i><button type="button" class="gx">'+T("Закрыть","Закрити","Close")+'</button><i class="ab"></i></div></div>';
    document.body.appendChild(w);
    var q=function(c){return w.querySelector(c)},fld=q(".fld"),over=false,iv,move,t0=Date.now(),limit=one?15:40,state;
    function stop(){over=true;clearInterval(iv);clearInterval(move)}
    function end(ok){if(over)return;q(".gmsg").textContent=state();stop();q(".res p").textContent=(ok?"🏆 ":"⏰ ")+(ok?gameWin():T("Время вышло. Попробуй ещё!","Час вийшов. Спробуй ще!","Time is up. Try again!"));q(".res").hidden=false}
    q(".gx").onclick=function(){stop();w.remove()};
    q(".again").onclick=function(){stop();w.remove();playGame(kind)};
    function cell(c){var e=document.createElement("button");e.type="button";e.className=c;fld.appendChild(e);return e}
    if(one){
      var hit=0,pos=-1,type="box",cells=[];
      var ART={box:'<svg viewBox="0 0 48 48"><path d="M24 4 44 13 24 22 4 13Z" fill="#e8b873"/><path d="M4 13 24 22V44L4 35Z" fill="#b97f43"/><path d="M44 13 24 22V44L44 35Z" fill="#d39a58"/><path d="M12 9.400 32 18.400V27L37 25V16L17 7Z" fill="#fff1c9"/></svg>',dog:'<span>🐕</span>'};
      ART.gold=ART.box.replace("#e8b873","#ffe680").replace("#b97f43","#d99a00").replace("#d39a58","#ffc21f");
      for(var i=0;i<9;i++)cells.push(cell("gwin"));
      var next=function(){
        if(pos>=0){cells[pos].innerHTML="";cells[pos].className="gwin"}
        var n;do n=Math.floor(Math.random()*9);while(n===pos);pos=n;
        var r=Math.random();type=r<.18?"dog":r<.3?"gold":"box";
        cells[n].innerHTML=ART[type];cells[n].className="gwin lit "+type};
      var restart=function(){next();clearInterval(move);move=setInterval(next,850)};
      cells.forEach(function(c,i){c.onclick=function(){
        if(over||i!==pos)return;snd("tap");
        var d=type==="gold"?2:type==="dog"?-2:1;hit=Math.max(0,hit+d);
        var f=document.createElement("u");f.textContent=(d>0?"+":"")+d;f.className=d<0?"bad":"";c.appendChild(f);
        pos=-1;c.className="gwin";setTimeout(function(){if(cells[pos]!==c)c.innerHTML=""},300);
        if(hit>=12)return end(true);restart()}});
      restart();
      state=function(){return "📦 "+Math.min(hit,12)+" / 12"};
    }else{
      var done=0,open=[],lock=false,deck=["🍕","🍔","🍣","🥡","☕","🍩"];deck=deck.concat(deck);
      for(var j=deck.length-1;j>0;j--){var r=Math.floor(Math.random()*(j+1)),tmp=deck[j];deck[j]=deck[r];deck[r]=tmp}
      deck.forEach(function(icon){
        var c=cell("gcard");c.innerHTML='<span class="in"><span class="bk">🛵</span><span class="fr">'+icon+'</span></span>';c.dataset.i=icon;
        c.onclick=function(){
          if(over||lock||c.classList.contains("up"))return;
          c.classList.add("up");open.push(c);snd("tap");
          if(open.length<2)return;
          if(open[0].dataset.i===open[1].dataset.i){open.forEach(function(x){x.classList.add("ok")});open=[];if(++done>=6)end(true)}
          else{lock=true;setTimeout(function(){open.forEach(function(x){x.classList.remove("up")});open=[];lock=false},700)}
        };
      });
      state=function(){return "✨ "+done+" / 6"};
    }
    function tick(){if(over)return;var ms=limit*1000-(Date.now()-t0);if(ms<=0)return end(false);q(".gmsg").textContent=state();q(".gt").textContent="⏱ "+Math.ceil(ms/1000);q(".gbar i").style.width=ms/limit/10+"%"}
    iv=setInterval(tick,100);tick();
  }
  setInterval(function(){
    var h=$("home");if(!h||h.querySelector("#roomPlay"))return;
    var b=document.createElement("button");b.type="button";b.id="roomPlay";b.textContent="🎮";b.setAttribute("aria-label",T("Мини-игры","Міні-ігри","Mini-games"));
    b.onclick=function(e){
      e.stopPropagation();
      if(!hasTv()||!hasPad())return popup("🔒 "+T("Мини-игры","Міні-ігри","Mini-games"),T("Купи 📺 и 🎮 в рюкзаке","Купи 📺 і 🎮 у рюкзаку","Buy 📺 and 🎮 in your backpack"));
      var w=document.createElement("div");w.className="modal";
      w.innerHTML='<div class="evcard" style="text-align:center"><h3>🎮 '+T("Во что играем?","У що граємо?","Pick a game")+'</h3><button type="button" class="tap" data-g="g1" style="min-height:56px;flex:none">📦 '+T("Лови посылки","Лови посилки","Catch parcels")+'</button><button type="button" class="tap" data-g="g2" style="min-height:56px;flex:none">🃏 '+T("Найди пары","Знайди пари","Find pairs")+'</button><button type="button" class="b plain" data-g="" style="min-height:48px;flex:none">'+T("Закрыть","Закрити","Close")+'</button></div>';
      document.body.appendChild(w);
      w.onclick=function(ev){var t=ev.target.closest("button");if(!t)return;w.remove();if(t.dataset.g)playGame(t.dataset.g)};
    };
    h.appendChild(b);
  },300);
(function(){
  function tick(){
    var sc=document.getElementById("scene");if(!sc)return;
    var road=sc.querySelector(".road");
    if(road&&!sc.querySelector("#xStreet")){
      var d=document.createElement("div");d.id="xStreet";d.style.bottom=(road.offsetHeight-12)+"px";
      d.innerHTML='<span style="animation-duration:19s">🚶</span><span style="animation-duration:27s;animation-delay:-11s">🚶‍♀️</span>';
      road.after(d);
    }
    var svg=sc.querySelector("#home svg");if(!svg)return;
    var sky=svg.querySelector('rect[fill="url(#sky)"]');
    if(sky&&!svg.querySelector("#wx")){
      var lv=S.flat||0,h='<g id="wx">';
      if(lv>0)h+='<path d="M114 91V52h9v39M160 91V'+(lv>1?36:48)+'h11v55" fill="#2b3570"/><path d="M117 58h3M117 66h3M164 50h3M164 60h3M164 70h3" stroke="#ffd879" stroke-width="3"/>';
      var col=S.si===0?"#fff":S.si===3?"#e08a2e":S.si===1?"#ffb7cf":"";
      if(col)for(var i=0;i<12;i++)h+='<circle class="fall" cx="'+(114+i*5.2)+'" cy="'+(32+(i*7)%20)+'" r="1.4" fill="'+col+'" style="animation-delay:-'+(i*.37%2.4)+'s"/>';
      sky.insertAdjacentHTML("afterend",h+"</g>");
    }
    var pet=S.x&&S.x.pet;
    if(pet)[].forEach.call(svg.querySelectorAll("text"),function(t){
      if(t.textContent!==pet||t.classList.contains("petx"))return;
      t.classList.add("petx");
      t.onclick=function(e){e.stopPropagation();var q=document.createElement("div");q.className="xcoin";q.textContent="❤️";q.style.cssText="left:55%;border:0;background:none;--x:0px";sc.appendChild(q);setTimeout(function(){q.remove()},800)};
    });
  }
  setInterval(tick,500);
})();

  (function(){
    var last=S.orders,ac=null,amb=null,on=false,shown=0;window.__ambClick=function(){snd2.click()};
    var snd2=document.createElement("button");snd2.type="button";snd2.id="xAmb";snd2.textContent="🔇";snd2.setAttribute("aria-label",T("Звуки города","Звуки міста","City sounds"));
    function bell(){if(!on)return;[880,660].forEach(function(fr,i){var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.18;o.frequency.value=fr;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.5)})}
    snd2.onclick=function(e){
      e.stopPropagation();on=!on;window.__ambOn=on;snd2.textContent=on?"🔊":"🔇";
      if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();
        var n=ac.sampleRate*3,buf=ac.createBuffer(1,n,n/3),d=buf.getChannelData(0),v=0;for(var i=0;i<n;i++){v=(v+(Math.random()*2-1)*.02)/1.02;d[i]=v*3}
        var src=ac.createBufferSource(),fl=ac.createBiquadFilter();amb=ac.createGain();src.buffer=buf;src.loop=true;fl.type="lowpass";fl.frequency.value=500;src.connect(fl);fl.connect(amb);amb.connect(ac.destination);src.start()}
      ac.resume();amb.gain.value=on?.12:0;
    };
    document.addEventListener("visibilitychange",function(){document.body.classList.toggle("xhid",document.hidden);if(ac)document.hidden?ac.suspend():ac.resume()});
    var WALL=["","hue-rotate(160deg) saturate(.7)","hue-rotate(230deg) brightness(.75)"];
    setInterval(function(){
      var sc=$("scene");if(!sc)return;
      
      if(S.orders-last>=5&&Date.now()-shown>9000&&!sc.querySelector("#home")){
        last=S.orders;shown=Date.now();bell();
        var who=["👩","👨","👵","🧔"][Math.floor(Math.random()*4)],say=[T("Спасибо!","Дякую!","Thank you!"),T("Как быстро!","Як швидко!","So fast!"),T("Ещё горячее!","Ще гаряче!","Still hot!")][Math.floor(Math.random()*3)];
        var d=document.createElement("div");d.className="xdoor";d.innerHTML='<div class="dr"><i></i><span>'+who+'</span></div><b>'+say+'</b>';sc.appendChild(d);setTimeout(function(){d.remove()},2600);
      }
      var c=$("courier");
      if(c&&!c.querySelector(".xdust"))c.insertAdjacentHTML("beforeend",'<u class="xdust"></u><u class="xdust two"></u>');
      var svg=sc.querySelector("#home svg");
      if(svg){var lv=Math.min(S.flat||0,2),w=svg.querySelector('rect[fill="url(#wall)"]');
        if(w&&w.style.filter!==WALL[lv])w.style.filter=WALL[lv];
        if(lv>1&&!svg.querySelector("#lux")&&w)w.insertAdjacentHTML("afterend",'<g id="lux" fill="none" stroke="#e0bd68" stroke-width="1.5"><rect x="8" y="8" width="344" height="140" rx="3"/><path d="M230 0v18M212 24q18 14 36 0M212 24v-7M230 31v-9M248 24v-7"/></g>')}
    },500);
  })();
  var gameTrip=doTrip;
  doTrip=function(a,x,y,auto){
    var e=S.energy,r=gameTrip(a,x,y,auto);
    if(r&&S.gamer>0){S.energy=e;S.exh=false}
    return r;
  };
  setInterval(function(){
    if(S.gamer>0&&!screen&&!paused()&&!document.hidden){S.gamer--}
    if(!S.f.gameNews&&S.orders>=20&&!screen&&!paused()&&!$("tut")&&!$("xPop")&&!document.querySelector(".modal:not([hidden])")){
      S.f.gameNews=1;save();
      popup("🎮 "+T("Новое!","Нове!","New!"),T("Купи телик и приставку в рюкзаке: откроются мини-игры с бонусом","Купи телевізор і приставку в рюкзаку: відкриються міні-ігри з бонусом","Buy the TV and console in your backpack to unlock mini-games"));
    }
  },1000);
  var bag=document.createElement("button");bag.id="bag";bag.textContent="🎒";bag.setAttribute("aria-label","Рюкзак");document.body.appendChild(bag);
  bag.onclick=function(){
    var w=document.createElement("div");w.className="modal";w.innerHTML='<div class="evcard">'+shop()+'</div>';document.body.appendChild(w);
    w.onclick=function(e){
      var b=e.target.closest("button");if(!b)return;
      if(b.hasAttribute("data-close"))return w.remove();
      var k=b.dataset.k,x=S.x;
      if(k==="g1"||k==="g2"){w.remove();return playGame(k)}
      if(k==="flat"){var nf=FLATS[flatLv()+1];if(!nf||S.money<nf[0])return;S.money-=nf[0];S.flat=flatLv()+1;snd("buy")}
      else if(PETS[k]){
        if(x.pets.indexOf(k)<0){if(S.money<PETS[k][0])return;S.money-=PETS[k][0];x.pets.push(k)}
        x.pet=k;
      }else if(x.room.indexOf(k)<0){if(S.money<ROOM[k])return;S.money-=ROOM[k];x.room.push(k);
        if(k==="📺"||k==="🎮"){
          if(hasTv()&&hasPad())popup("🎮 "+T("Мини-игры открыты!","Міні-ігри відкрито!","Mini-games unlocked!"),T("Они в рюкзаке, под комнатой","Вони в рюкзаку, під кімнатою","Find them in your backpack, below the room"));
          else popup(k+" "+T("Есть!","Є!","Got it!"),T("Теперь купи ещё ","Тепер купи ще ","Now buy ")+(hasTv()?"🎮":"📺")+T(", чтобы играть"," , щоб грати"," to play").replace(" ,",","));
        }
      }
      save();update();w.firstChild.innerHTML=shop();
    };
  };
  setInterval(function(){
    if(Date.now()-last>900)combo=0;
    var l=$("xline");
    if(l){l.textContent=[S.gamer>0?"🎮 "+T("Азарт геймера","Азарт геймера","Gamer Rush")+": "+S.gamer+" s · "+T("силы не тратятся","сили не витрачаються","no energy cost"):"",Date.now()<fever?"🔥 "+T("Час пик ×2","Година пік ×2","Rush hour ×2")+": "+Math.ceil((fever-Date.now())/1000)+" s":"",combo>=3?T("Комбо ","Комбо ","Combo ")+combo+" · ×"+mult()+(combo<30&&Date.now()>fever+60000?T(" · до часа пик "," · до години пік "," · rush in ")+(30-combo):""):""].filter(Boolean).join(" | ")}
    var sc=$("scene");
    if(sc){var p=sc.querySelector(".pet");if(!p){p=document.createElement("span");p.className="pet";sc.appendChild(p)}if(p.dataset.k!==String(S.x.pet||"")){p.dataset.k=S.x.pet||"";p.innerHTML=S.x.pet?vol(petSvg(S.x.pet)):""}}
  },300);
})();
/* === Комната отдыха: видна, пока курьер восстанавливает силы === */
(function(){
  var st=document.createElement("style");
  st.textContent="#home{position:absolute;inset:0;z-index:7}#home svg{width:100%;height:100%;display:block}#home .zz{animation:zz 2.4s ease-in-out infinite}#home .stm{animation:stm 2.4s ease-in-out infinite}#home .tw{animation:tw 1.8s ease-in-out infinite alternate}@keyframes zz{0%,100%{transform:translateY(2px);opacity:.45}50%{transform:translateY(-4px);opacity:1}}@keyframes stm{0%,100%{transform:translateY(2px);opacity:.2}50%{transform:translateY(-3px);opacity:.85}}@keyframes tw{to{opacity:.2}}@media (prefers-reduced-motion:reduce){#home .zz,#home .stm,#home .tw{animation:none}}";
  document.head.appendChild(st);
  function R(x,y,w,h,f,r){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+f+'"/>'}
  function C(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'}
  function P(d,f){return '<path d="'+d+'" fill="'+f+'"/>'}
  function E(x,y,a,b,f){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"/>'}
  function SH(x,y,w){return E(x,y,w,4,"rgba(60,30,10,.22)")}
  var F={
    "🎄":'<path d="M113 150h18l-2 13h-14z" fill="#8b4a36"/><rect x="119" y="144" width="6" height="7" fill="#5a3a25"/><path d="M122 122Q134.15 138 149 147Q122 142 95 147Q109.85 138 122 122Z" fill="#245c43"/><path d="M122 122Q109.85 138 95 147Q111.2 144 122 144Z" fill="#2f7352"/><path d="M122 106Q131.9 123 144 132Q122 127 100 132Q112.1 123 122 106Z" fill="#245c43"/><path d="M122 106Q112.1 123 100 132Q113.2 129 122 129Z" fill="#2f7352"/><path d="M122 91Q129.65 107 139 116Q122 111 105 116Q114.35 107 122 91Z" fill="#245c43"/><path d="M122 91Q114.35 107 105 116Q115.2 113 122 113Z" fill="#2f7352"/><path d="M109 112q13 7 25 0M104 128q18 9 36 1M99 143q23 9 46 0" fill="none" stroke="#d9bc72" stroke-width="1"/><circle cx="115" cy="115" r="5.28" fill="#ffd36b" opacity=".22"/><circle class="gl" style="animation-delay:-0.0s" cx="115" cy="115" r="2.2" fill="#ffd36b"/><circle cx="128" cy="115" r="5.28" fill="#ff7b6e" opacity=".22"/><circle class="gl" style="animation-delay:-0.5s" cx="128" cy="115" r="2.2" fill="#ff7b6e"/><circle cx="108" cy="130" r="5.28" fill="#7ec8ff" opacity=".22"/><circle class="gl" style="animation-delay:-1.0s" cx="108" cy="130" r="2.2" fill="#7ec8ff"/><circle cx="123" cy="133" r="5.28" fill="#8ee59a" opacity=".22"/><circle class="gl" style="animation-delay:-1.5s" cx="123" cy="133" r="2.2" fill="#8ee59a"/><circle cx="137" cy="129" r="5.28" fill="#ffd36b" opacity=".22"/><circle class="gl" style="animation-delay:-0.0s" cx="137" cy="129" r="2.2" fill="#ffd36b"/><circle cx="105" cy="144" r="5.28" fill="#ff7b6e" opacity=".22"/><circle class="gl" style="animation-delay:-0.5s" cx="105" cy="144" r="2.2" fill="#ff7b6e"/><circle cx="121" cy="147" r="5.28" fill="#7ec8ff" opacity=".22"/><circle class="gl" style="animation-delay:-1.0s" cx="121" cy="147" r="2.2" fill="#7ec8ff"/><circle cx="139" cy="143" r="5.28" fill="#8ee59a" opacity=".22"/><circle class="gl" style="animation-delay:-1.5s" cx="139" cy="143" r="2.2" fill="#8ee59a"/><circle cx="122" cy="102" r="5.28" fill="#ffd36b" opacity=".22"/><circle class="gl" style="animation-delay:-0.0s" cx="122" cy="102" r="2.2" fill="#ffd36b"/><path d="M122 80l3 7 7 .6-5.3 4.6 1.6 7-6.3-3.8-6.3 3.8 1.6-7-5.3-4.6 7-.6z" fill="#f5c85a"/>',
    "🕰️":C(128,38,15,"#8a5a3b")+C(128,38,11,"#fff8ee")+R(127,30,2,9,"#333")+R(128,37,7,2,"#333"),
    "📚":R(166,52,60,4,"#8a5a3b")+R(170,32,8,20,"#e5484d")+R(180,36,8,16,"#3c7ac4")+R(190,30,8,22,"#4a9a6a")+R(206,40,12,12,"#ffc244",4),
    "🎉":'<path d="M0 5Q45 24 90 6Q135 24 180 6Q225 24 270 6Q315 24 360 5" fill="none" stroke="#3d4a3f" stroke-width="1.5"/><circle cx="18" cy="11" r="6.24" fill="#ffd36b" opacity=".22"/><circle class="gl" style="animation-delay:-0.0s" cx="18" cy="11" r="2.6" fill="#ffd36b"/><circle cx="45" cy="15" r="6.24" fill="#ff7b6e" opacity=".22"/><circle class="gl" style="animation-delay:-0.5s" cx="45" cy="15" r="2.6" fill="#ff7b6e"/><circle cx="72" cy="11" r="6.24" fill="#7ec8ff" opacity=".22"/><circle class="gl" style="animation-delay:-1.0s" cx="72" cy="11" r="2.6" fill="#7ec8ff"/><circle cx="108" cy="11" r="6.24" fill="#8ee59a" opacity=".22"/><circle class="gl" style="animation-delay:-1.5s" cx="108" cy="11" r="2.6" fill="#8ee59a"/><circle cx="135" cy="15" r="6.24" fill="#ffd36b" opacity=".22"/><circle class="gl" style="animation-delay:-0.0s" cx="135" cy="15" r="2.6" fill="#ffd36b"/><circle cx="162" cy="11" r="6.24" fill="#ff7b6e" opacity=".22"/><circle class="gl" style="animation-delay:-0.5s" cx="162" cy="11" r="2.6" fill="#ff7b6e"/><circle cx="198" cy="11" r="6.24" fill="#7ec8ff" opacity=".22"/><circle class="gl" style="animation-delay:-1.0s" cx="198" cy="11" r="2.6" fill="#7ec8ff"/><circle cx="225" cy="15" r="6.24" fill="#8ee59a" opacity=".22"/><circle class="gl" style="animation-delay:-1.5s" cx="225" cy="15" r="2.6" fill="#8ee59a"/><circle cx="252" cy="11" r="6.24" fill="#ffd36b" opacity=".22"/><circle class="gl" style="animation-delay:-0.0s" cx="252" cy="11" r="2.6" fill="#ffd36b"/><circle cx="288" cy="11" r="6.24" fill="#ff7b6e" opacity=".22"/><circle class="gl" style="animation-delay:-0.5s" cx="288" cy="11" r="2.6" fill="#ff7b6e"/><circle cx="315" cy="15" r="6.24" fill="#7ec8ff" opacity=".22"/><circle class="gl" style="animation-delay:-1.0s" cx="315" cy="15" r="2.6" fill="#7ec8ff"/><circle cx="342" cy="11" r="6.24" fill="#8ee59a" opacity=".22"/><circle class="gl" style="animation-delay:-1.5s" cx="342" cy="11" r="2.6" fill="#8ee59a"/>',
    "🖼️":P("M63 28L44 40M63 28L82 40","none")+'<path d="M44 40L63 28L82 40" fill="none" stroke="#7a5a48"/>'+R(36,40,54,42,"#8a5a3b",3)+R(39,43,48,36,"#fff8ee")+R(43,47,40,28,"#bfe3ff")+C(73,54,4,"#ffd25a")+P("M43 75L57 55L71 75Z","#4f8f78")+P("M59 75L72 61L83 75Z","#6fb594"),
    "📺":SH(293,153,44)+R(255,126,76,22,"#a9714a",4)+R(259,131,32,12,"#c28a60",2)+R(295,131,32,12,"#c28a60",2)+C(287,137,1.5,"#fff")+C(299,137,1.5,"#fff")+R(261,148,4,6,"#5b3a26")+R(321,148,4,6,"#5b3a26")+R(287,118,12,8,"#3a3d52")+R(253,68,80,51,"#23253a",5)+R(257,72,72,43,"url(#tv)",2)+P("M257 115L277 92L296 115Z","#3f8f82")+P("M280 115L305 86L329 115Z","#2f6f7a")+C(317,82,5,"#fff2b0")+P("M262 72h14l-19 24v-17z","rgba(255,255,255,.22)"),
    "🎮":R(272,121,36,12,"#4b45b8",6)+C(276,131,6,"#4b45b8")+C(304,131,6,"#4b45b8")+R(278,125,9,3,"#fff",1)+R(281,122,3,9,"#fff",1)+C(298,125,2,"#ff8fa3")+C(303,129,2,"#7ee0d0"),
    "🛋️":SH(198,166,62)+R(152,104,92,40,"#4a7bd0",16)+R(158,110,39,30,"#6b9bea",10)+R(199,110,39,30,"#6b9bea",10)+R(146,134,104,24,"#5b8def",7)+R(150,132,47,13,"#7aa8f2",6)+R(199,132,47,13,"#7aa8f2",6)+R(138,122,18,38,"#4a7bd0",9)+R(240,122,18,38,"#4a7bd0",9)+P("M162 118l24-4 4 22-24 4z","#ffd089")+P("M148 158h8l-2 9h-4zM240 158h8l-2 9h-4z","#6b432a"),
    "🪴":SH(342,171,17)+'<path d="M341 150V112M341 138l-12-16M341 132l12-18" stroke="#3d7a50" stroke-width="2" fill="none"/>'+E(341,108,7,12,"#5cbf80")+E(327,119,10,7,"#3f9a62")+E(354,112,9,7,"#4cae72")+E(330,137,10,6,"#5cbf80")+E(352,133,10,6,"#3f9a62")+P("M329 149h24l-4 22h-16z","#d9774f")+R(327,146,28,6,"#eb9068",2),
    "🐠":R(292,50,62,4,"#8a5a3b",2)+R(297,18,52,33,"rgba(190,232,250,.65)",4)+R(299,26,48,23,"#6cc6e8",2)+P("M299 46q12-5 24 0t24-1v4h-48z","#e8cf94")+'<path d="M305 47q-4-8 1-14M340 47q5-7 0-12" stroke="#2f9a68" stroke-width="2.5" fill="none"/>'+E(322,36,8,5,"#ff9240")+P("M315 36l-7-5v10z","#ff9240")+C(326,35,1.2,"#222")+C(336,30,1.5,"#fff")+C(339,24,1,"#fff")
  };
  var DEF='<defs><linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#34406e"/><stop offset=".6" stop-color="#5b5688"/><stop offset="1" stop-color="#8a6a8e"/></linearGradient><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#1d2559"/><stop offset="1" stop-color="#5a5fa8"/></linearGradient><linearGradient id="tv" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#7ee0d0"/><stop offset="1" stop-color="#6c8cff"/></linearGradient><radialGradient id="glow"><stop stop-color="#fff3b0" stop-opacity=".85"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>';
  setInterval(function(){
    var sc=$("scene"),h=$("home");if(!sc)return;
    if(!S.exh&&Date.now()-lastTap<=12000){if(h)h.remove();return}
    if(!h){h=document.createElement("div");h.id="home";sc.appendChild(h)}
    var x=S.x,pc=Math.ceil(S.energy/maxEnergy()*100-.5),key=x.room.join()+x.pet+flatLv()+S.lang;
    var pe=h.querySelector("#homePc");if(pe&&pe.textContent!==String(pc)){pe.textContent=pc;var br=h.querySelector("#homeBar");if(br)br.setAttribute("width",1.36*Math.max(0,Math.min(100,pc)))}
    if(h.dataset.k===key)return;h.dataset.k=key;
    h.innerHTML='<svg viewBox="0 0 360 214" preserveAspectRatio="xMidYMid slice" shape-rendering="geometricPrecision">'+DEF+R(0,0,360,214,"url(#wall)")+(flatLv()?R(0,0,360,152,WALLS[flatLv()]):"")+R(0,152,360,62,"#b9774a")+R(0,150,360,5,"#f3d9b8")+
      '<path d="M0 162H360M0 176H360M0 194H360" stroke="#3f2616" stroke-opacity=".55" stroke-width=".8"/><path d="M180 90L-90 214M180 90L-10 214M180 90L60 214M180 90L125 214M180 90L235 214M180 90L300 214M180 90L370 214M180 90L450 214" stroke="#3f2616" stroke-opacity=".3" fill="none" clip-path="url(#flr)"/><path d="M8 168q40-4 80 0M230 186q45 5 100-1M60 205q50-5 90 0" stroke="#c99a6c" stroke-opacity=".35" fill="none"/><clipPath id="flr"><rect y="155" width="360" height="59"/></clipPath><linearGradient id="fsh" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#000" stop-opacity=".35"/><stop offset=".5" stop-opacity="0"/></linearGradient><rect y="155" width="360" height="59" fill="url(#fsh)"/><path d="M112 155H176L232 214H118Z" fill="#bcd3ff" opacity=".13"/><ellipse cx="190" cy="186" rx="98" ry="19" fill="#2f7f7a"/><ellipse cx="190" cy="186" rx="82" ry="15" fill="none" stroke="#ffd48a" stroke-width="2.5"/><ellipse cx="190" cy="186" rx="62" ry="10" fill="#e9785f" opacity=".85"/><ellipse cx="190" cy="186" rx="38" ry="6" fill="#ffd48a" opacity=".8"/>'+
      R(105,24,78,72,"#e6ded0",3)+R(110,29,68,62,"url(#sky)")+C(160,43,7,"#fff1b8")+C(163.5,40.5,6.5,"#272f66")+C(120,38,1,"#fff")+C(134,46,.8,"#fff")+C(145,35,1,"#fff")+C(171,57,.8,"#fff")+
      P("M110 91V66h11v8h9V56h13v18h8V63h12v9h15v19z","#171c3f")+'<path d="M113 71h3M113 78h3M134 62h3M138 69h3M134 77h3M154 69h3M160 76h3M169 79h3M124 82h3" stroke="#ffd879" stroke-width="3"/>'+
      P("M114 29h16l-20 34V36z","rgba(255,255,255,.12)")+R(142.5,29,3,62,"#e6ded0")+R(110,57,68,3,"#e6ded0")+
      R(99,94,90,6,"#fff",2)+R(99,100,90,3,"rgba(90,50,30,.18)")+
      P("M97 20h24q-2 36-17 52q9 12 10 30H97z","#8c5450")+P("M191 20h-24q2 36 17 52q-9 12-10 30h17z","#8c5450")+'<path d="M106 23q0 30-7 46M182 23q0 30 7 46" stroke="#65393a" stroke-width="2" fill="none"/>'+R(99,69,13,5,"#b89a5a",2)+R(176,69,13,5,"#b89a5a",2)+R(92,18,104,4,"#8a5a3b",2)+C(92,20,4,"#8a5a3b")+C(196,20,4,"#8a5a3b")+
      C(228,66,70,"url(#glow)")+P("M212 62L172 150H284L244 62Z","rgba(255,214,130,.13)")+'<path d="M228 0V46" stroke="#7a5a48" stroke-width="2"/><path d="M212 62q2-18 16-18t16 18z" fill="#ffb84d"/>'+
      /* обои, паркет, полка, куртка, часы, кружка */
      '<path d="M12 0V150M48 0V150M84 0V150M204 0V150M240 0V150M276 0V150M312 0V150M348 0V150" stroke="#fff" stroke-opacity=".06" stroke-width="7"/>'+
      '<path d="M40 155v19M150 155v19M280 155v19M95 174v22M215 174v22M320 174v22M55 196v18M180 196v18M300 196v18" stroke="#b57c53" stroke-width="1"/>'+
      R(10,27,74,4,"#8a5a3b",1)+R(14,11,6,16,"#e5484d",1)+R(21,8,5,19,"#3c7ac4",1)+R(27,13,7,14,"#4a9a6a",1)+R(35,10,5,17,"#bd9146",1)+'<path d="M44 12l5-1 3 16h-5z" fill="#8a63c4"/>'+P("M66 19h10l-2 8h-6z","#d9774f")+E(68,15,3,5,"#4cae72")+E(74,16,3,5,"#3f9a62")+
      C(16,49,2.5,"#8a5a3b")+P("M10 55q6-7 12 0l7 9-5 4-2-3v31H10V65l-2 3-4-4z","#bd9146")+'<path d="M16 54v42" stroke="#7a5200" stroke-width="1"/>'+R(10,80,12,3,"#e9f6ff")+
      C(258,30,14,"#8a5a3b")+C(258,30,11,"#e6ded0")+'<path d="M258 22v8l6 3M258 20v2M258 38v2M248 30h2M266 30h2" stroke="#4a3428" stroke-width="1.5" fill="none" stroke-linecap="round"/>'+
      R(116,83,11,11,"#3c7ac4",2)+'<path d="M127 85q6 1 0 7" fill="none" stroke="#3c7ac4" stroke-width="2"/><path class="stm" d="M119 80q-3-4 0-8M124 80q3-4 0-8" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"/>'+
      '<path class="tw" d="M128 48l1 3 3 1-3 1-1 3-1-3-3-1 3-1zM175 37l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" fill="#fff"/>'+
      (x.room.indexOf("🎉")<0?'<path d="M0 4Q45 18 90 5Q135 18 180 5Q225 18 270 5Q315 18 360 4" fill="none" stroke="#1f2747" stroke-width="1"/>'+[22,45,68,112,135,158,202,248,292,315,338].map(function(n,i){var c=["#ffd36b","#ff8f7e","#8fe3d0"][i%3],y=n%90===45?13:11;return '<g class="gl" style="animation-delay:-'+(i%4)*.5+'s">'+C(n,y,6,"rgba(255,220,140,.18)")+C(n,y,2.4,c)+'</g>'}).join(""):"")+
      x.room.map(function(k){return F[k]?'<g class="it">'+F[k]+"</g>":""}).join("")+
      /* термосумка, шлем и кроссовки у стены */
      SH(276,195,22)+R(261,164,31,31,"#bd9146",5)+R(261,164,31,9,"#00a082",4)+C(276.5,184,8,"#fff")+P("M278 178l-6 8h4l-2 7 7-9h-4z","#23201a")+
      P("M264 164q0-15 13-15t13 15z","#e5484d")+'<path d="M269 155q4-4 10-3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>'+
      P("M296 190h9q9 1 8 7h-17zM310 198h9q9 1 8 7h-17z","#fff")+'<path d="M296 197h17M310 205h17" stroke="#23201a" stroke-width="1.6"/>'+

      SH(78,180,70)+R(14,110,14,74,"#8a5a3b",6)+R(17,116,8,50,"#a86f4a",3)+R(132,140,10,44,"#8a5a3b",4)+R(22,164,116,12,"#a86f4a",3)+R(24,150,114,17,"#fff",7)+
      R(26,135,40,21,"#e8efff",10)+'<path d="M31 140q14-4 29 0" stroke="#b9c9ee" stroke-width="1.2" fill="none"/>'+
      '<g class="sleeper">'+C(49,139,12,"#f4c7a1")+P("M37 137q0-15 16-12q10 2 9 12q-7-9-25 0z","#5a3720")+E(38.5,141,2.2,3,"#e8ad85")+
      '<path d="M45 139q2.500 2 5 0M54 139q2 2 4.500 0M43 134.500l6-1M54 133.500l5 1" fill="none" stroke="#3a2a1e" stroke-width="1.2" stroke-linecap="round"/><path d="M49 145q3 2.500 6 0" fill="none" stroke="#6b4332" stroke-width="1.3" stroke-linecap="round"/>'+E(44,143.5,3,1.8,"rgba(242,115,107,.5)")+
      P("M60 148q10-8 30-6t46 3q6 2 5 10v19H62q-6-13-2-26z","#ff6b6b")+P("M60 148q10-6 20-5q-10 8-7 31H62q-6-13-2-26z","#ff9a9a")+
      '<path d="M96 144q-6 14-2 30M118 145q-4 12 0 29M76 161q30-6 64 0" stroke="#e8555c" stroke-width="1.4" fill="none"/>'+R(92,152,13,11,"#ffd089",2)+R(120,162,12,10,"#7ee0d0",2)+E(72,156,6,4.5,"#f4c7a1")+'</g>'+
      R(24,174,7,12,"#8a5a3b",3)+R(130,174,7,12,"#8a5a3b",3)+
      (function(){
        function ln(d,c,w){return '<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
        function sw(inner,x,y,f,t){return '<g>'+inner+'<animateTransform attributeName="transform" type="rotate" values="'+f+' '+x+' '+y+';'+t+' '+x+' '+y+';'+f+' '+x+' '+y+'" dur=".7s" repeatCount="indefinite"/></g>'}
        function leg(c){return ln("M0 161L-2 174L0 185",c,8.5)+'<path d="M4 182h-8q-9 1-9 7h17z" fill="#fff" stroke="#2a2f3d" stroke-width=".8"/><path d="M-13 189h17" stroke="#e5484d" stroke-width="1.8"/>'}
        function arm(c){return ln("M1 137L-3 149L-9 156",c,6.5)+'<circle cx="-10" cy="157" r="3.6" fill="#f0bd95"/>'}
        return '<g class="walk"><ellipse cx="0" cy="190" rx="22" ry="3.5" fill="#000" opacity=".28"/><g class="step">'+
        sw(arm("#00735d"),1,137,-26,26)+sw(leg("#1f2a42"),0,161,-24,24)+
        '<rect x="7" y="132" width="19" height="28" rx="5" fill="#ffc244" stroke="#8a5a00" stroke-width=".9"/><rect x="7" y="132" width="19" height="7" rx="3.5" fill="#00a082"/><circle cx="17" cy="149" r="5.5" fill="#fff"/><path d="M18 144.500l-4 5h3l-1 4.500 4.500-6h-3z" fill="#23201a"/>'+
        sw(leg("#2b3a5c"),0,161,24,-24)+
        '<path d="M-9 137q1-9 10-9q10 0 10 10l1 24q-10 4-21 0z" fill="#00a082"/><path d="M-9 152h20v3.500h-20z" fill="#e9f6ff"/><path d="M-3 130v31" stroke="#006b56" stroke-width="1.2"/><path d="M4 130q5 12 3 24" fill="none" stroke="#2a2f3d" stroke-width="2.4"/>'+
        '<rect x="-3" y="123" width="7" height="8" fill="#e0a878"/><ellipse cx="-1" cy="117" rx="10" ry="11" fill="#f4c7a1"/><path d="M-11 117q-3 3 1 4" fill="#f4c7a1"/><path d="M1 110q11 3 7 17l-5-3q2-6-2-9z" fill="#5a3720"/><ellipse cx="2.500" cy="119" rx="2" ry="3" fill="#e8ad85"/><ellipse cx="-7" cy="116" rx="1.2" ry="1.7" fill="#2a1e16"/><path d="M-9.500 112.500l5-.8" stroke="#3a2a1e" stroke-width="1.2" fill="none"/><path d="M-9 123q3 2.500 6 .5" stroke="#8a4a38" stroke-width="1.2" fill="none" stroke-linecap="round"/><ellipse cx="-5" cy="120.500" rx="2.500" ry="1.500" fill="#f2736b" opacity=".45"/>'+
        '<path d="M-13 113q0-14 13-14t12 15q-12-5-25-1z" fill="#e5484d"/><path d="M-13 112l-5 2.500 6 .5z" fill="#a82c30"/><path d="M-7 103q6-4 13 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M8 113q-2 10-12 14" stroke="#2a2f3d" stroke-width="1" fill="none"/>'+
        sw(arm("#00a082"),1,137,26,-26)+'</g></g>'})()+
      '<g class="zz" font-weight="800" fill="#e4e8ff"><text x="68" y="128" font-size="14">z</text><text x="79" y="117" font-size="18">z</text><text x="92" y="106" font-size="22">Z</text></g>'+(x.pet?'<text x="182" y="188" font-size="27">'+x.pet+'</text>':"")+
      '<g pointer-events="none"><radialGradient id="vg" cx=".62" cy=".3" r=".8"><stop stop-color="#ffd9a0" stop-opacity=".14"/><stop offset=".6" stop-color="#201530" stop-opacity="0"/><stop offset="1" stop-color="#0d0a1c" stop-opacity=".32"/></radialGradient><rect width="360" height="214" fill="url(#vg)"/></g>'+
      '<rect x="92" y="184" width="176" height="26" rx="13" fill="#141a30" opacity=".86" stroke="#ffd48a" stroke-opacity=".5"/><text x="180" y="197" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">'+flatName(flatLv())+' ⚡ <tspan id="homePc" fill="#ffd36b">'+pc+'</tspan>%</text><rect x="112" y="202" width="136" height="3.5" rx="1.75" fill="#fff" opacity=".18"/><rect id="homeBar" x="112" y="202" width="'+1.36*Math.max(0,Math.min(100,pc))+'" height="3.5" rx="1.75" fill="#59e39b"/></svg>';
  },300);
})();

(function(){function akb(){
  var svg=document.querySelector('#view svg[viewBox="0 0 360 214"]');
  if(!svg)return;
  var g=svg.querySelector('#akb'),has=S.veh&&S.veh.escooter;
  if(!has){if(g)g.remove();return}
  if(g)return;
  g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id='akb';g.setAttribute('transform','translate(0,-8)');
  g.innerHTML='<defs><linearGradient id="akbG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a5262"/><stop offset="1" stop-color="#1d222c"/></linearGradient></defs>'+
  '<rect x="224" y="122" width="16" height="20" rx="3" fill="#fff" stroke="#c9b9a6"/><circle cx="229" cy="132" r="1.6" fill="#555"/><circle cx="235" cy="132" r="1.6" fill="#555"/>'+
  '<path d="M232 138C232 176 228 184 212 180" fill="none" stroke="#23262e" stroke-width="2.5" stroke-linecap="round"/>'+
  '<ellipse cx="185" cy="193" rx="34" ry="4" fill="#000" opacity=".22"/>'+
  '<path d="M170 167v-5q0-5 5-5h20q5 0 5 5v5" fill="none" stroke="#2b303b" stroke-width="4"/>'+
  '<rect x="156" y="165" width="58" height="27" rx="7" fill="url(#akbG)"/><rect x="159" y="167" width="52" height="3" rx="1.5" fill="#fff" opacity=".18"/>'+
  '<rect x="156" y="173" width="6" height="11" fill="#00a082"/><rect x="208" y="176" width="7" height="8" rx="2" fill="#ffc244"/>'+
  '<path d="M172 172l-6 8h4l-2 7 7-9h-4l3-6z" fill="#ffd54a"/>'+
  [0,1,2,3].map(function(i){return '<rect x="'+(181+i*6)+'" y="175" width="4" height="8" rx="1" fill="#59e39b"><animate attributeName="opacity" values=".55;1;1" keyTimes="0;'+(0.15+i*0.2)+';1" dur="2.4s" calcMode="discrete" repeatCount="indefinite"/></rect>'}).join('');
  svg.appendChild(g);
}
new MutationObserver(akb).observe($("view"),{childList:true,subtree:true});setInterval(akb,400);akb();})();

/* === Вход в город: окно с ценой === */
(function(){
  var enter=cityClick;
  cityClick=function(i){
    var c=CITIES[i];
    if(!c.price||(S.cities&&S.cities[c.id]))return enter(i);
    var left=c.price-S.money,need=needLeft(c),w=document.createElement("div");w.className="modal";
    w.innerHTML='<div class="evcard"><h3>'+cn(c)+'</h3><p>'+L3("Вход в город","Вхід у місто","City entry")+'</p><div class="evamt">'+fmt(c.price)+' $</div><p>'+L3("У тебя: ","У тебе: ","You have: ")+fmt(S.money)+' $'+(left>0?'<br>'+L3("Не хватает: ","Не вистачає: ","You need: ")+fmt(left)+' $':'')+'<br>'+L3("Доставки: ","Доставки: ","Deliveries: ")+fmt(Math.min(S.taps||0,c.need))+' / '+fmt(c.need)+'</p><button class="tap" style="min-height:56px;flex:0 0 auto"'+(left>0||need>0?' disabled style="opacity:.5;min-height:56px"':'')+'>'+L3("Купить вход","Купити вхід","Buy entry")+'</button><button class="burger" style="width:100%">'+L3("Назад","Назад","Back")+'</button></div>';
    var b=w.querySelectorAll("button");
    b[0].onclick=function(){w.remove();enter(i)};b[1].onclick=function(){w.remove()};
    document.body.appendChild(w);
  };
})();
/* === Панель, «Авто» и обучение === */
(function(){
  var st=document.createElement("style");
  st.textContent="#panel{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:6px}";
  document.head.appendChild(st);
  var trip0=doTrip,n=0;
  doTrip=function(m,x,y,a){
    var before=S.money,r=trip0.apply(this,arguments),pay=S.money-before;
    if(a&&pay>0){
      var pet={"🐈":.1,"🐕":.2,"🐢":.25,"🦜":.3}[S.x.pet]||0,k=1+pet;
      if(++n%15===0&&rate()>=4.5)k*=5;
      S.money+=Math.round(pay*(k-1));
    }
    return r;
  };
  var steps=[["👆",L3("Жми большую кнопку, чтобы доставлять заказы.","Тисни велику кнопку, щоб доставляти замовлення.","Tap the big button to deliver orders.")],["⚡",L3("Энергия кончилась? Курьер отдыхает дома.","Енергія скінчилась? Кур'єр відпочиває вдома.","Out of energy? The courier rests at home.")],["🎒",L3("В рюкзаке питомец, комната и коллекция.","У рюкзаку улюбленець, кімната й колекція.","Your pet, room and collection are in the backpack.")]],i=0;
  function tut(){
    var w=$("tut");if(!w){w=document.createElement("div");w.id="tut";w.className="modal";document.body.appendChild(w)}
    w.innerHTML='<div class="evcard"><div class="evamt">'+steps[i][0]+'</div><p>'+steps[i][1]+'</p><button class="tap" style="min-height:56px">'+(i<2?L3("Дальше","Далі","Next"):L3("Поехали","Поїхали","Let's go"))+'</button></div>';
    w.querySelector("button").onclick=function(){if(++i<3)tut();else{w.remove();S.x.tut=1;save()}};
  }
  if(!S.x.tut){S.x.tut=1;save();tut()}
  setInterval(function(){
    var g=$("goalLine");if(!g||g.parentNode.id==="panel")return;
    var p=document.createElement("div");p.id="panel";g.before(p);
    ["goalLine","goalBar"].forEach(function(id){var e=$(id);if(e)p.appendChild(e)});
  },350);
})();
/* ---------- Выбор заказа, клиенты, грузы, смена дня, районы, образ ---------- */
(function(){
var T3=function(a){return L3(a[0],a[1],a[2])};
var TYPES=[{n:["Рядом","Поруч","Nearby"],tg:5,m:1},{n:["Далеко","Далеко","Far"],tg:20,m:5},{n:["Срочно","Терміново","Urgent"],tg:12,m:5,sec:12}];
var DIST=[
 {n:["Старый город: на машине нельзя","Старе місто: машиною не можна","Old town: no cars"],m:1.2},
 {n:["Спальный район: без лифтов, +усталость","Спальний район: без ліфтів, +втома","Suburbs: no lifts, more tiring"],m:1.3,en:.6},
 {n:["Порт: сильный ветер, груз страдает","Порт: сильний вітер, вантаж страждає","Port: strong wind hurts cargo"],m:1.25,wind:1}];
var CARGO=[null,["🎂 Торт","🎂 Торт","🎂 Cake"],["🍕 Пицца","🍕 Піца","🍕 Pizza"]];
var WHO=[
 {i:"👵",n:["Бабушка Зина","Бабуся Зіна","Granny Zina"],q:[["Отвези пирожки внуку","Відвези пиріжки онуку","Take pies to my grandson"],["Забери мои очки у соседки","Забери мої окуляри в сусідки","Fetch my glasses"],["Банки с вареньем — всей родне","Банки з варенням — усій рідні","Jam jars for the family"]]},
 {i:"🧑‍💻",n:["Голодный программист","Голодний програміст","Hungry coder"],q:[["Кофе, пока не упал сервер","Кава, поки не впав сервер","Coffee before the server dies"],["Три пиццы в ночь релиза","Три піци в ніч релізу","Three pizzas on release night"],["Новая клавиатура, срочно","Нова клавіатура, терміново","A new keyboard, now"]]},
 {i:"👨‍🍳",n:["Повар Арсен","Кухар Арсен","Chef Arsen"],q:[["Срочно зелень на кухню","Терміново зелень на кухню","Herbs for the kitchen"],["Обед критику","Обід критику","Lunch for the critic"],["Банкет на весь двор","Бенкет на весь двір","A feast for the block"]]},
 {i:"👧",n:["Школьница Мира","Школярка Міра","Mira"],q:[["Забытый дома проект","Забутий удома проєкт","My forgotten project"],["Корм для котят","Корм для кошенят","Food for kittens"],["Подарок маме","Подарунок мамі","A present for mum"]]}];
var PH=[["🌅",["Утро","Ранок","Morning"],1,"rgba(255,170,90,.18)"],["🚦",["Час пик","Година пік","Rush hour"],1.1,"transparent"],["🌇",["Вечер","Вечір","Evening"],1,"linear-gradient(180deg,rgba(255,150,80,.30),rgba(255,140,170,.16) 40%,rgba(90,80,160,.10) 70%,rgba(30,35,80,.14))"],["🌙",["Ночь","Ніч","Night"],1.15,"rgba(15,25,70,.45)"]];
var COL=[0,90,180,270],STK=["","⭐","🔥","🐱","⚡"],lastTap=0,last="";
function N(){if(!S.nx)S.nx={o:null,list:null,st:[0,0],hue:0,stk:0};if(!Array.isArray(S.nx.st))S.nx.st=[];while(S.nx.st.length<WHO.length)S.nx.st.push(0);if(!S.nx.list)roll();return S.nx}
function rnd(n){return Math.floor(Math.random()*n)}
function roll(){S.nx.list=TYPES.map(function(x,i){return {t:i,d:rnd(3),c:Math.random()<.5?1+rnd(2):0}})}
function mins(){return Math.min(1439,Math.floor((S.dayT||0)/DAY*1440))}
function phase(){var h=mins()/60;return PH[h<6||h>=22?3:h<12?0:h<18?1:2]}
function pay(o){var m=o.w!=null?7+3*S.nx.st[o.w]:TYPES[o.t].m*DIST[o.d].m*(o.c?1.4:1);return r10(netNow()*m,10)}
function finish(ok){
  var n=N(),o=n.o,sum=o.rw;
  if(ok){if(o.c)sum=r10(sum*o.hp/100,10);S.money+=sum;S.total+=sum;if(o.w!=null)n.st[o.w]++;say("✅ +"+fmt(sum)+" $");snd("ach")}
  else{var f=Math.min(S.money,r10(sum*.3,10));S.money-=f;fineLog(f);addRate(-.05);say(T3(["Опоздал! Штраф ","Запізнився! Штраф ","Too late! Fine "])+fmt(f)+" $",true);snd("bad")}
  if(ok&&o.c===2){if(warm(o)>0){var tp=r10(o.rw*.25,10);S.money+=tp;S.total+=tp;say("✅ +"+fmt(sum)+" $ · 🔥 +"+fmt(tp)+" $")}else{addRate(-.03);say(T3(["Пицца остыла. Без чаевых","Піца охолола. Без чайових","The pizza went cold. No tip"]),true)}}
  n.o=null;roll();save();draw();update();
}
var trip1=doTrip;
doTrip=function(m,x,y,a){
  var n=N(),o=n.o,d=o&&o.d!=null?DIST[o.d]:null;
  var r=trip1.call(this,m*phase()[2],x,y,a);
  if(!r||!o)return r;
  if(d&&d.en)S.energy=Math.max(0,S.energy-d.en);
  if(o.c){var now=Date.now();if(!a&&now-lastTap<300)o.hp-=5;if(!a)lastTap=now;if(d.wind)o.hp-=1;o.hp=Math.max(20,o.hp)}
  if(++o.n>=o.tg)finish(true);else draw();
  return r;
};
function warm(o){return Math.max(0,Math.ceil(o.tg*.6+4-(Date.now()-(o.t0||0))/1000))}
function take(o){var n=N();if(n.o)return;o.n=0;o.hp=100;o.t0=Date.now();o.rw=pay(o);
  if(o.w!=null)o.tg=8+4*n.st[o.w];else{o.tg=TYPES[o.t].tg;if(TYPES[o.t].sec)o.end=Date.now()+TYPES[o.t].sec*1000}
  n.o=o;save();draw()}
function btnx(act,html,off,cls){return '<button class="'+(cls||"b plain")+(off?' off':'')+'" data-nx="'+act+'"'+(off?' disabled':'')+'>'+html+'</button>'}
function chip(x,cls){return '<em'+(cls?' class="'+cls+'"':'')+'>'+x+'</em>'}
function place(d){var x=T3(DIST[d].n),i=x.indexOf(":");return '<span class="od"><u>📍 '+x.slice(0,i)+'</u> · '+x.slice(i+2)+'</span>'}
var ICO=["🚶","🗺️","⚡"],SEC=function(){return L3("с","с","s")};
function html(){
  var n=N(),o=n.o,p=phase(),h='<div class="ohead"><h3>'+(o?T3(["Текущий заказ","Поточне замовлення","Current order"]):T3(["Выбери заказ","Обери замовлення","Pick an order"]))+'</h3><span>'+p[0]+' '+T3(p[1])+(p[2]>1?' <b>×'+dec(p[2],p[2]===1.1?1:2)+'</b>':'')+'</span></div>';
  if(o){
    var w=o.w!=null;
    h+='<div class="ord live '+(w?"k3":"k"+o.t)+'"><i class="oi">'+(w?WHO[o.w].i:ICO[o.t])+'</i><span class="om"><b>'+(w?T3(WHO[o.w].n):T3(TYPES[o.t].n))+'</b>'+(w?'<span class="od">'+T3(WHO[o.w].q[n.st[o.w]])+'</span>':place(o.d))+'</span><span class="op">'+fmt(o.rw)+' $</span>'+
      '<div class="opr"><div class="bar"><i style="width:'+o.n/o.tg*100+'%"></i></div><span>'+o.n+' / '+o.tg+'</span></div>'+
      '<span class="oc">'+(o.end?chip('⏱ '+Math.max(0,Math.ceil((o.end-Date.now())/1000))+' '+SEC(),"hot"):'')+(o.c?chip(T3(CARGO[o.c]))+chip(T3(["Целость","Цілість","Condition"])+' '+o.hp+'%')+chip(T3(["не спеши","не поспішай","go gently"])):'')+(o.c===2?chip('🔥 '+warm(o)+' '+SEC(),"hot"):'')+'</span></div>';
  }else{
    n.list.forEach(function(q,i){var no=q.d===0&&S.cur==="car",y=TYPES[q.t];
      h+=btnx("o"+i,'<i class="oi">'+ICO[q.t]+'</i><span class="om"><b>'+T3(y.n)+'</b>'+place(q.d)+'<span class="oc">'+chip('📦 '+y.tg)+(y.sec?chip('⏱ '+y.sec+' '+SEC(),"hot"):'')+(q.c?chip(T3(CARGO[q.c])):'')+'</span></span><span class="op">'+fmt(pay(q))+' $</span>',no,"ord k"+q.t)});
  }
  return h;
}
function whoHTML(){
  var n=N(),h='<b>💬 '+T3(["Постоянные клиенты","Постійні клієнти","Regulars"])+'</b>';
  if(n.o)h+='<small>'+T3(["Сначала закончи текущий заказ","Спочатку заверши поточне замовлення","Finish your current order first"])+'</small>';
  WHO.forEach(function(w,i){var s=n.st[i];h+=s<3?btnx("w"+i,w.i+' '+T3(w.n)+' '+(s+1)+'/3<small>'+T3(w.q[s])+'</small>',!!n.o):'<small>'+w.i+' '+T3(w.n)+' ✅</small>'});
  return h;
}
function lookHTML(){
  var n=N();return '<b>🖌️ '+T3(["Цвет и наклейка курьера","Колір і наліпка кур’єра","Courier colour and sticker"])+'</b><div class="btns">'+btnx("c",'🎨 '+T3(["Цвет","Колір","Colour"]))+btnx("s",(STK[n.stk]||'🏷')+' '+T3(["Наклейка","Наліпка","Sticker"]))+'</div>';
}
function card2(id,fn,put){
  var e=$(id);if(!e){e=document.createElement("div");e.id=id;e.className="card";e.style.marginTop="12px";put(e)}
  var h=fn();if(h!==e._h){e.innerHTML=h;e._h=h}
}
function draw(){
  var n=N(),r=document.documentElement.style;
  r.setProperty("--hue",COL[n.hue]+"deg");r.setProperty("--stk",'"'+STK[n.stk]+'"');
  var sc=$("scene");if(sc){var v=$("tint");if(!v){v=document.createElement("div");v.id="tint";sc.appendChild(v)}v.style.background=phase()[3];
    var lm=$("lamps");if(!lm){lm=document.createElement("div");lm.id="lamps";lm.innerHTML="<div>"+new Array(9).join("<i></i>")+"</div>";sc.appendChild(lm)}
    var ph=phase()[0];lm.className=ph==="🌇"||ph==="🌙"?"on":""}
  var a=$("aWho");if(a)card2("who",whoHTML,function(e){a.appendChild(e)});
  if(S.tab==="wear")card2("look",lookHTML,function(e){$("view").appendChild(e)});
  var j=$("jobs");if(!j)return;var e=$("nx");
  if(!e){e=document.createElement("div");e.id="nx";e.className="card";j.before(e);last=""}
  var h=html();if(h!==last){e.innerHTML=h;last=h}
}
document.addEventListener("click",function(ev){
  var b=ev.target.closest("[data-nx]");if(!b)return;var k=b.getAttribute("data-nx"),n=N(),i=+k[1];
  if(k==="c")n.hue=(n.hue+1)%COL.length;else if(k==="s")n.stk=(n.stk+1)%STK.length;
  else if(k[0]==="o")take(Object.assign({},n.list[i]));else{take({w:i});S.tab="orders";renderTab();window.scrollTo(0,0)}
  save();draw();
});
var st=document.createElement("style");
st.textContent="#nx{margin-top:12px}#nx .b,#who .b{flex:none}#look .btns .b{flex:1}#nx .off,#who .off{opacity:.45}#xline:empty,#view .where:empty,#aMore:empty{display:none}#courier svg{filter:hue-rotate(var(--hue,0deg))}#courier::before{content:var(--stk,'');position:absolute;top:-14px;left:0;font-size:18px}#tint{position:absolute;inset:0;pointer-events:none;z-index:5}";
document.head.appendChild(st);
tabHooks.push(draw);
setInterval(function(){var o=N().o;if(o&&o.end&&Date.now()>o.end)finish(false);else draw()},400);
})();
/* ---------- Своя курьерская служба ---------- */
(function(){
var NAMES=["Макс","Оля","Артём","Соня"],last="";
var Z=[{n:["Центр: спокойно","Центр: спокійно","Centre: safe"],k:1.5,r:0},
 {n:["Промзона: риск 18%","Промзона: ризик 18%","Industrial: 18% risk"],k:2.2,r:.18},
 {n:["Порт: риск 35%","Порт: ризик 35%","Port: 35% risk"],k:3.2,r:.35}];
var T3=function(a){return L3(a[0],a[1],a[2])};
function F(){var f=S.firm||(S.firm={c:[],day:null});f.c.forEach(function(c){if(!c.city)c.city=cid()});return f}
function here(){return F().c.filter(function(c){return c.city===cid()})}
function wage(){return r10(netNow()*10,10)}
function price(){return wage()*30*(here().length+1)}
var end0=endDay;
endDay=function(){
  var f=F(),sum=0;
  if(f.c.length){
    f.c=f.c.filter(function(c){if(S.money<c.w)return false;S.money-=c.w;sum-=c.w;
      var st=stat(f),g0=c.g||0;st.pay+=c.w;
      var run=Math.min(Math.round(c.w*RUN[g0]),Math.floor(S.money));S.money-=run;sum-=run;st.run+=run;c.out=(c.out||0)+c.w+run;
      if(Math.random()<BRK[g0]*(1-.25*(f.gar||0))){var fx=Math.min(Math.round(c.w*FIX[g0]),Math.floor(S.money));S.money-=fx;sum-=fx;st.fix+=fx;c.out+=fx;say("🔧 "+c.n+": "+T3(["поломка, ремонт −","поломка, ремонт −","breakdown, repair −"])+fmt(fx)+" $",true,4000)}
      var z=Z[c.z];if(Math.random()>=z.r){var g=Math.round(c.w*z.k*mult(c)*(1+.1*(f.gar||0)));S.money+=g;S.total+=g;sum+=g;st.inc+=g;c.inc=(c.inc||0)+g}return true});
    f.day=sum;f.m=(f.m||0)+sum;
  }
  var was=gameDate().getMonth();
  end0();
  if(gameDate().getMonth()!==was){
    var due=taxDue(f),pay=Math.min(due,Math.floor(S.money)),rec={x:stat(f),m:f.m||0,old:f.debt||0,due:due,pay:pay};
    S.money-=pay;f.m=0;rec.x.tax=pay;f.prev=rec.x;f.st=zero();f.debt=due>pay?Math.round((due-pay)*1.1):0;rec.left=f.debt;
    f.c.forEach(function(c){c.inc=0;c.out=0});
    if(due){S.log=S.log||[];S.log.unshift("🧾 "+T3(["Налог −","Податок −","Tax −"])+fmt(pay)+" $");taxWin(rec)}
    save();renderTab();
  }else{var left=daysToTax(),need=taxDue(f);if(left<=3&&need>S.money)say("⚠️ "+T3(["Дней до налога: ","Днів до податку: ","Days until tax: "])+left+T3([". Не хватает: ",". Не вистачає: ",". Short by: "])+fmt(Math.ceil(need-S.money))+" $",true,6000)}
};
var TR=[["🚶 Пешком","🚶 Пішки","🚶 On foot",1,0],["🚲 Велосипед","🚲 Велосипед","🚲 Bike",1.25,8],["🛴 Самокат","🛴 Самокат","🛴 E-scooter",1.5,12],["🛵 Мопед","🛵 Мопед","🛵 Moped",1.8,18],["🚗 Машина","🚗 Машина","🚗 Car",2.2,30]];
var IT={v:["bag",6,.15,["🎒 Термосумка","🎒 Термосумка","🎒 Thermal bag"]],f:["form",4,.1,["🧥 Форма","🧥 Форма","🧥 Uniform"]]};
var TAX=.18;
var RUN=[0,.03,.07,.15,.35],BRK=[0,.04,.05,.07,.08],FIX=[0,.5,1,2,4];
function zero(){return {inc:0,pay:0,run:0,fix:0,buy:0,tax:0}}
function stat(f){return f.st||(f.st=zero())}
function table(x){var d=x.inc-x.pay-x.run-x.fix-x.buy;
  return [[["Доход","Дохід","Income"],x.inc],[["Зарплаты","Зарплати","Wages"],-x.pay],[["Бензин и зарядка","Бензин і зарядка","Fuel and charging"],-x.run],[["Ремонт","Ремонт","Repairs"],-x.fix],[["Покупки","Покупки","Purchases"],-x.buy],[["Итого до налога","Разом до податку","Total before tax"],d]].map(function(r){return '<div style="display:flex;justify-content:space-between"><span>'+T3(r[0])+'</span><b>'+(r[1]<0?"−":"")+fmt(Math.abs(r[1]))+' $</b></div>'}).join('')}
function mult(c){return TR[c.g||0][3]*(1+(c.bag?.15:0)+(c.form?.1:0))}
function taxDue(f){return Math.round((f.debt||0)+Math.max(0,f.m||0)*TAX)}
function b(a,txt,cls){return '<button type="button" class="b '+(cls||"plain")+'" data-fm="'+a+'">'+txt+'</button>'}
function buy(a,name,cost){return b(a,name+'<small>'+fmt(cost)+' $</small>')}
function line(k,v){return '<div><dt>'+T3(k)+'</dt><dd>'+v+'</dd></div>'}
function html(){
  var f=F(),h='<h3>🏢 '+T3(["Своя служба","Своя служба","Your company"])+'</h3><p>'+cn(city())+' · '+T3(["курьеры ","кур’єри ","couriers "])+here().length+'/4</p>';
  if(S.veh.car!=="own"&&!f.c.length)return h+'<p>🔒 '+T3(["Откроется, когда купишь машину","Відкриється, коли купиш машину","Unlocks when you buy the car"])+'</p>';
  if(f.day!=null)h+='<dl class="rows">'+line(["Итог прошлого дня","Підсумок минулого дня","Last day"],(f.day<0?"−":"+")+fmt(Math.abs(f.day))+' $')+'</dl>';
  f.c.forEach(function(c,i){if(c.city!==cid())return;var g=c.g||0,ups='';
    if(g<4)ups+=buy("u"+i,T3(TR[g+1]),c.w*TR[g+1][4]);
    if(!c.bag)ups+=buy("v"+i,T3(IT.v[3]),c.w*IT.v[1]);
    if(!c.form)ups+=buy("f"+i,T3(IT.f[3]),c.w*IT.f[1]);
    h+='<div class="fc"><div class="fch"><b>'+c.n+'</b><span>'+T3(TR[g])+(c.bag?' 🎒':'')+(c.form?' 🧥':'')+'</span><button type="button" class="fcx" data-fm="x'+i+'" aria-label="'+T3(["Уволить","Звільнити","Fire"])+'">✕</button></div>'+
      '<div class="fcs">'+T3(["В день ","На день ","Daily "])+fmt(c.w)+' $ · '+T3(["за месяц +","за місяць +","month +"])+fmt(c.inc||0)+' / −'+fmt(c.out||0)+' $ '+((c.inc||0)>=(c.out||0)?'✅':'⚠️')+'</div>'+
      '<div class="fcg">'+b("z"+i,'📍 '+T3(Z[c.z].n))+ups+'</div></div>'});
  var away=f.c.length-here().length;
  if(away)h+='<p>'+T3(["Курьеров в других городах: ","Кур’єрів в інших містах: ","Couriers in other cities: "])+away+'</p>';
  if(here().length<4)h+=b("h",T3(["Нанять курьера","Найняти кур’єра","Hire a courier"])+' · '+fmt(price())+' $<small>'+T3(["зарплата в день ","зарплата на день ","daily wage "])+fmt(wage())+' $</small>',"main");
  if((f.gar||0)<3)h+=b("g",T3(["Гараж службы","Гараж служби","Company garage"])+" "+((f.gar||0)+1)+"/3 · "+fmt(gar(f))+" $<small>"+T3(["доход +10%, поломки −25%","дохід +10%, поломки −25%","income +10%, breakdowns −25%"])+"</small>");
  return h;
}
function gar(f){return wage()*100*Math.pow(3,f.gar||0)}
function draw(){
  var j=$("aFirm");if(!j)return;var e=$("firm");
  if(!e){e=document.createElement("div");e.id="firm";e.className="card";e.style.marginTop="12px";j.appendChild(e);last=""}
  var h=html();if(h!==last){e.innerHTML=h;last=h}
}
document.addEventListener("click",function(ev){
  var el=ev.target.closest("[data-fm]");if(!el)return;var k=el.getAttribute("data-fm"),f=F(),i=+k.slice(1);
  if(k[0]==="x"&&!el.dataset.arm){el.dataset.arm="1";el.textContent=T3(["Уволить?","Звільнити?","Fire?"]);el.style.width="auto";return}
  if(k==="g"){var q=gar(f);if(S.money<q||(f.gar||0)>=3){say(T3(["Не хватает денег","Бракує грошей","Not enough money"]),true);return}S.money-=q;f.m=(f.m||0)-q;stat(f).buy+=q;f.gar=(f.gar||0)+1}
  else if(k==="h"){var p=price();if(S.money<p||here().length>=4){say(T3(["Не хватает денег","Бракує грошей","Not enough money"]),true);return}
    S.money-=p;f.c.push({n:NAMES.filter(function(n){return !here().some(function(c){return c.n===n})})[0],w:wage(),z:0,city:cid()})}
  else if("uvf".indexOf(k[0])>=0){var c=f.c[i],n=(c.g||0)+1,it=IT[k[0]];
    if(k[0]==="u"?n>4:c[it[0]])return;
    var cost=c.w*(k[0]==="u"?TR[n][4]:it[1]);
    if(S.money<cost){say(T3(["Не хватает денег","Бракує грошей","Not enough money"]),true);return}
    S.money-=cost;f.m=(f.m||0)-cost;stat(f).buy+=cost;c.out=(c.out||0)+cost;if(k[0]==="u")c.g=n;else c[it[0]]=true}
  else if(k[0]==="z")f.c[i].z=(f.c[i].z+1)%3;else f.c.splice(i,1);
  save();update();draw();
});
tabHooks.push(draw);
setInterval(draw,500);
})();
/* ---------- Часы и диалоги ---------- */
(function(){
var T3=function(a){return L3(a[0],a[1],a[2])};
var D3=[["👵",[
 [["Внучок совсем худой! Отвези ему пирожки.","Онучок зовсім худий! Відвези йому пиріжки.","My grandson is so thin! Take him these pies."],["Довезу горячими!","Довезу гарячими!","They'll arrive hot!"]],
 [["Очки забыла у Вали. Без них и кота не найду.","Забула окуляри у Валі. Без них і кота не знайду.","I left my glasses at Val's. I can't even find the cat."],["А кот у вас на плече.","А кіт у вас на плечі.","The cat is on your shoulder."]],
 [["Двадцать банок варенья. Не разбей!","Двадцять банок варення. Не розбий!","Twenty jars of jam. Don't break any!"],["Двадцать? Мне точно нужна машина побольше.","Двадцять? Мені точно потрібна більша машина.","Twenty? I need a bigger car."]]]],
 ["🧑‍💻",[
 [["Сервер держится на мне, а я на кофе.","Сервер тримається на мені, а я на каві.","The server runs on me, and I run on coffee."],["Уже бегу, не засыпайте!","Вже біжу, не засинайте!","On my way, stay awake!"]],
 [["Релиз в полночь. Нужны три пиццы.","Реліз опівночі. Потрібні три піци.","Release at midnight. I need three pizzas."],["А спать когда?","А спати коли?","And when do you sleep?"],],
 [["Клавиатура умерла. Я пролил тот самый кофе.","Клавіатура померла. Я пролив ту саму каву.","My keyboard died. I spilled that coffee."],["Кофе больше не повезу!","Каву більше не повезу!","No more coffee from me!"]]]],["👨‍🍳",[[["Базилик кончился, а зал полный!","Базилік скінчився, а зала повна!","Out of basil and the room is full!"]],[["Сегодня придёт критик. Не урони.","Сьогодні прийде критик. Не впусти.","A critic is coming. Don't drop it."]],[["Пять звёзд! Кормим весь двор.","П’ять зірок! Годуємо весь двір.","Five stars! Dinner for everyone."]]]],
["👧",[[["Проект сдавать через урок!","Проєкт здавати через урок!","It's due next lesson!"]],[["Во дворе котята. Маме пока не говори.","У дворі кошенята. Мамі поки не кажи.","Kittens in the yard. Don't tell mum yet."]],[["Мама разрешила одного. Неси ей цветы!","Мама дозволила одного. Неси їй квіти!","Mum said we can keep one. Take her flowers!"]]]]];
function talk(w,step){
  var old=$("talk");if(old)old.remove();
  var d=D3[w],l=d[1][step],i=0,m=document.createElement("div");m.id="talk";m.className="modal";document.body.appendChild(m);
  function show(){
    m.innerHTML='<div class="evcard"><div class="evamt">'+(i?"🛵":d[0])+'</div><p>'+T3(l[i])+'</p><button class="tap" style="min-height:56px">'+T3(["Дальше","Далі","Next"])+'</button></div>';
    m.querySelector("button").onclick=function(){if(++i<l.length)show();else m.remove()};
  }
  show();
}
document.addEventListener("click",function(ev){
  var b=ev.target.closest('[data-nx^="w"]');if(!b)return;var w=+b.getAttribute("data-nx")[1];
  setTimeout(function(){var o=S.nx&&S.nx.o;if(o&&o.w===w)talk(w,S.nx.st[w])},0);
},true);
setInterval(function(){
  var sc=$("scene");if(!sc)return;var c=$("clock");
  if(!c){c=document.createElement("div");c.id="clock";c.style.cssText="position:absolute;left:8px;top:8px;z-index:7;background:#16202ecc;color:#fff;border-radius:99px;padding:3px 10px;font:700 14px var(--f-mono)";sc.appendChild(c)}
  var m=Math.min(1439,Math.floor((S.dayT||0)/DAY*1440)),two=function(n){return (n<10?"0":"")+n};
  c.textContent=two(Math.floor(m/60))+":"+two(m%60);
},200);
})();
/* ---------- Районы, перекрёстки, сувениры, радио, кредит ---------- */
(function(){
var T=function(a,b,c){return L3(a,b,c||a)};
var DN=[["Центр","Центр","Centre"],["Вокзал","Вокзал","Station"],["Рынок","Ринок","Market"],["Набережная","Набережна","Riverside"]];
var SV={prg:"🍺",vie:"🎻",mad:"💃",ank:"🫖",cai:"🐪",was:"🦅",pek:"🐉",sel:"🏯",tok:"🌸",bsb:"🦜",ast:"🦅",talin:"🗝️",kyiv:"🌰",odesa:"🐚",waw:"🧜",ber:"🐻",spb:"⚓",rom:"🏺",msk:"🪆",par:"🗼",ny:"🗽",lon:"☎️"};
var NEWS=[[["Забастовка метро: оплата ×2","Страйк метро: оплата ×2","Metro strike: pay ×2"],2],[["Городской фестиваль: оплата ×1,5","Міський фестиваль: оплата ×1,5","City festival: pay ×1.5"],1.5],[["Перекрыли мосты: оплата ×0,8","Перекрили мости: оплата ×0,8","Bridges closed: pay ×0.8"],.8]];
function Q(){return S.plus||(S.plus={d:{},sv:{},radio:true,debt:0})}
var news=null,nextNews=Date.now()+90000,juncAt=Date.now(),last={};
var pay0=cityPay;cityPay=function(){return pay0()*(news&&Q().radio&&news.city===cid()&&Date.now()<news.end?news.m:1)};
function mine(id){return Q().d[id]||(Q().d[id]=[0,0,0,0])}
function crew(id){return S.firm?S.firm.c.filter(function(c){return c.city===id}).length:0}
function atkCost(){return r10(netNow()*40,10)}
var end0=endDay;endDay=function(){
  var sum=0,lost=0,q=Q(),base=r10(netNow()*8,10);
  Object.keys(q.d).forEach(function(id){q.d[id].forEach(function(v,i){if(!v)return;if(!crew(id)&&Math.random()<.08){q.d[id][i]=0;lost++}else sum+=base})});
  S.money+=sum;S.total+=sum;
  if(sum||lost)say("🏙️ +"+fmt(sum)+" $"+(lost?" · "+T("конкурент отбил районов: ","конкурент відбив районів: ","districts lost: ")+lost:""),!!lost,4000);
  end0();
};
function junction(){
  var n=netNow(),w=card("junc",'<h3>🚦 '+T("Развилка","Розвилка","Junction")+'</h3><p>'+T("Срезать дворами или ехать спокойно?","Зрізати дворами чи їхати спокійно?","Cut through the yards or play it safe?")+'</p><button class="tap" style="min-height:56px">⚡ '+T("Срезать","Зрізати","Shortcut")+' · +'+fmt(n*8)+' $ (65%)</button><button class="b plain">🐢 '+T("Спокойно","Спокійно","Safe")+' · +'+fmt(n)+' $</button>');
  var b=w.querySelectorAll("button"),done=function(v,m){w.remove();v=Math.max(-S.money,Math.round(v));S.money+=v;if(v>0)S.total+=v;say(m+" "+(v<0?"−":"+")+fmt(Math.abs(v))+" $",v<0);save();update()};
  b[0].onclick=function(){if(Math.random()<.65)done(n*8,"⚡");else done(-n*3,"💥")};b[1].onclick=function(){done(n,"🐢")};
}
var trip0=doTrip;doTrip=function(m,x,y,a){
  var before=S.money,r=trip0(m,x,y,a);if(!r)return r;var q=Q(),g=S.money-before;
  if(q.debt>0&&g>0){var p=Math.min(q.debt,g*.3);q.debt-=p;S.money-=p;if(q.debt<1){q.debt=0;say("🎉 "+T("Кредит выплачен","Кредит виплачено","Loan paid off"))}}
  if(!a){
    if(!q.sv[cid()]&&Math.random()<.01){q.sv[cid()]=1;say(SV[cid()]+" "+T("Найден сувенир!","Знайдено сувенір!","Souvenir found!"),false,4000);snd("ach");save()}
    if(Date.now()-juncAt>75000&&Math.random()<.04&&!screen&&!document.querySelector(".modal:not([hidden])")){juncAt=Date.now();junction()}
  }
  return r;
};
function btn2(a,txt,off,cls){return '<button class="b '+(cls||"plain")+'" data-z="'+a+'"'+(off?" disabled":"")+'>'+txt+'</button>'}
function hood(){
  var q=Q(),d=mine(cid()),k=crew(cid()),cost=atkCost(),h='<b>🏙️ '+T("Районы","Райони","Districts")+' · '+cn(city())+'</b><small>'+(k?T("Шанс захвата ","Шанс захоплення ","Capture chance ")+Math.min(90,30+k*15)+"% · "+T("доход в конце дня","дохід наприкінці дня","paid at day end"):T("Найми курьера в этом городе, чтобы захватывать","Найми кур’єра в цьому місті, щоб захоплювати","Hire a courier here to capture"))+'</small>';
  DN.forEach(function(n,i){h+=btn2("a"+i,(d[i]?"🟢 ":"🔴 ")+L3(n[0],n[1],n[2])+(d[i]?" ✓":" · "+fmt(cost)+" $"),d[i]||!k||S.money<cost)});
  h+='<b>🎁 '+T("Сувениры","Сувеніри","Souvenirs")+' '+Object.keys(q.sv).length+'/'+Object.keys(SV).length+'</b><div style="font-size:26px">'+CITIES.map(function(c){return q.sv[c.id]?SV[c.id]:"▫️"}).join(" ")+'</div>';
  var on=news&&Date.now()<news.end&&news.city===cid();
  h+='<b>📻 '+T("Радио курьера","Радіо кур’єра","Courier radio")+'</b><small>'+(q.radio?(on?L3(news.t[0],news.t[1],news.t[2]):T("Играет музыка, ждём новости…","Грає музика, чекаємо новини…","Waiting for news…")):T("Выключено","Вимкнено","Off"))+'</small>'+btn2("r",q.radio?T("Выключить","Вимкнути","Turn off"):T("Включить","Увімкнути","Turn on"));
  return h;
}
function loan(){
  var q=Q(),h='<b>🏦 '+T("Кредит на транспорт","Кредит на транспорт","Vehicle loan")+'</b>';
  if(q.debt>0)return h+'<small>'+T("Долг: ","Борг: ","Debt: ")+fmt(Math.ceil(q.debt))+' $ · '+T("гасится 30% с каждого заказа","гаситься 30% з кожного замовлення","30% of each order repays it")+'</small>';
  return "";
}
function panel(id,html,before){
  var e=$(id);if(!html){if(e)e.remove();return}
  if(!e){e=document.createElement("div");e.id=id;e.className="card";e.style.marginTop="12px";before(e);last[id]=""}
  var h=html();if(h!==last[id]){e.innerHTML=h;last[id]=h}
}
function draw(){
  var j=$("aHood");if(j)panel("hood",hood,function(e){j.appendChild(e)});
  if(S.tab==="veh"){if(Q().debt>0)panel("loan",loan,function(e){$("view").appendChild(e)});else{var le=$("loan");if(le)le.remove()}}
}
document.addEventListener("click",function(ev){
  var el=ev.target.closest("[data-z]");if(!el||el.disabled)return;var k=el.getAttribute("data-z"),q=Q(),a=k.slice(1);
  if(k==="r")q.radio=!q.radio;
  else if(k[0]==="a"){var c=atkCost();if(S.money<c||!crew(cid()))return;S.money-=c;if(Math.random()<Math.min(.9,.3+crew(cid())*.15)){mine(cid())[+a]=1;say("🟢 "+T("Район твой!","Район твій!","District captured!"));snd("ach")}else{say(T("Конкурент удержал район","Конкурент утримав район","The rival held on"),true);snd("bad")}}
  else{var v=vById(a);if(q.debt>0||!reqMet(v)||S.veh[a]==="own")return;q.debt=Math.round(vp(v).buy*1.2);S.money+=S.dep[a]||0;delete S.dep[a];S.veh[a]="own";snd("buy");renderTab()}
  save();update();draw();
});
tabHooks.push(draw);
setInterval(function(){
  if(Q().radio&&Date.now()>nextNews){var n=NEWS[rndN(0,NEWS.length-1)];news={t:n[0],m:n[1],city:cid(),end:Date.now()+60000};nextNews=Date.now()+180000;say("📻 "+L3(n[0][0],n[0][1],n[0][2]),n[1]<1,4000)}
  draw();
},500);
})();
/* ---------- Отдых, снег на дороге, особенности транспорта ---------- */
(function(){
var two={bike:1,escooter:1,moped:1,rollers:1,ebike:1,cargo:1};
function snow(){return season().id==="winter"?(window.__snow||0):0}
var tip0=tipChance;tipChance=function(){return tip0()+(S.cur==="escooter"?.05:0)+(S.cur==="car"||S.cur==="van"||S.cur==="drone"?0:.1*snow())};
var pay0=cityPay;cityPay=function(){return pay0()*(S.cur==="moped"&&raining()?1.1:1)};
var trf0=tripFor;tripFor=function(v){var r=trf0(v);r.net*=v.id==="cargo"?1.1:1;return r};
var aut0=autoInterval;autoInterval=function(){return aut0()*(S.cur==="ebike"?.9:S.cur==="van"?.85:1)};
var tip1=tipChance;tipChance=function(){return tip1()+(S.cur==="drone"?.08:S.cur==="rollers"?.03:0)};
var PERK={bike:["🚲 Лёгкий ход: −10% усталости","🚲 Легкий хід: −10% втоми","🚲 Light ride: −10% tiredness"],
 escooter:["🛴 +5% к шансу чаевых","🛴 +5% до шансу чайових","🛴 +5% tip chance"],
 moped:["🛵 +10% оплаты в дождь","🛵 +10% оплати в дощ","🛵 +10% pay in rain"],
 car:["🚗 Снег на дороге не мешает","🚗 Сніг на дорозі не заважає","🚗 Road snow has no effect"]};
setInterval(function(){
  var card=document.querySelector(".rcard");
  if(card){var e=$("restT");if(!e){e=document.createElement("div");e.id="restT";card.appendChild(e)}
    var msg="";
    if(S.exh){var k=(season().id==="summer"?.8:1)*Math.max(.7,outfit())*(1+.2*flatLv())*(1+.15*(S.bed||0))*(1+skinB("en")),n=Math.max(1,Math.ceil((.35-S.energy/maxEnergy())*30/k));msg="⏳ "+L3("Отдых: ещё ","Відпочинок: ще ","Resting: ")+n+L3(" с"," с"," s left")}
    else if(snow()>.15)msg="❄️ "+L3("Снег на дороге: чаевые чаще, на двух колёсах тяжелее","Сніг на дорозі: чайові частіше, на двох колесах важче","Snowy road: more tips, harder on two wheels");
    if(e.textContent!==msg)e.textContent=msg}
  var v=$("view");
  if(v&&S.tab==="veh"&&(S.orders||0)>=50&&!$("perks")){var p=document.createElement("div");p.id="perks";var IC={foot:"🚶",rollers:"🛼",bike:"🚲",ebike:"⚡",escooter:"🛴",cargo:"📦",moped:"🛵",car:"🚗",van:"🚚",drone:"🛸"};p.innerHTML='<details'+(window.__perksOpen?" open":"")+'><summary style="cursor:pointer;font-weight:800;min-height:40px;line-height:40px">⭐ '+L3("Бонусы транспорта","Бонуси транспорту","Vehicle bonuses")+'</summary>'+VEH.map(function(x){return '<div style="font-size:13px;line-height:1.45'+(S.cur===x.id?';color:#2f8f6e':'')+'">'+IC[x.id]+" <b>"+t("v."+x.id+".n")+":</b> "+vbonus(x.id)+"</div>"}).join("")+"</details>";p.firstChild.addEventListener("toggle",function(){window.__perksOpen=this.open});v.prepend(p)}
  if(S.tab!=="veh"&&$("perks"))$("perks").remove();
},400);
})();
/* ---------- Погода по сезонам ---------- */
(function(){
var F=[],G=[],C=[],key="",prev=performance.now(),T=0,calm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
var COL={spring:["#ffb3cf","#ffd1e1","#fff"],autumn:["#e08a2e","#c7492f","#e9b83a","#9c5a24"],summer:["#fff6c2","#fff"]};
var N={winter:90,spring:28,summer:18,autumn:30};
function R(a,b){return a+Math.random()*(b-a)}
function make(id,W,H,top){var z=Math.random(),w=id==="winter";return {x:R(0,W),y:top?-8:R(0,H*.7),z:z,r:w?.7+z*z*2.6:2+z*2.5,v:w?14+z*34:id==="summer"?R(4,10):18+z*24,p:R(0,6.3),g:R(H-44,H-3),c:COL[id]?COL[id][Math.random()*COL[id].length|0]:"#fff"}}
function shape(x,id,f,a,rot){
  x.save();x.translate(f.x,f.y);x.rotate(rot);x.globalAlpha=a;x.fillStyle=f.c;x.beginPath();
  if(id==="winter"){
    if(f.r>2.4){x.strokeStyle="#fff";x.lineWidth=.8;for(var k=0;k<3;k++){x.rotate(1.047);x.moveTo(-f.r*1.5,0);x.lineTo(f.r*1.5,0)}x.stroke()}else{x.arc(0,0,f.r,0,7);x.fill()}
  }else if(id==="autumn"){x.moveTo(-f.r*1.5,0);x.quadraticCurveTo(0,-f.r*1.3,f.r*1.5,0);x.quadraticCurveTo(0,f.r*1.3,-f.r*1.5,0);x.fill();x.strokeStyle="rgba(70,35,10,.6)";x.lineWidth=.7;x.beginPath();x.moveTo(-f.r*2,0);x.lineTo(f.r,0);x.stroke()}
  else{x.ellipse(0,0,f.r,id==="spring"?f.r*.6:f.r*.5,0,0,7);x.fill()}
  x.restore();
}
function loop(now){
  requestAnimationFrame(loop);
  var dt=Math.min(.05,(now-prev)/1000);prev=now;T+=dt;
  var gq=document.body.getAttribute("data-gfx");if(gq==="low"||gq==="mid")return;
  var sc=$("scene");if(!sc||screen)return;
  var W=sc.clientWidth,H=sc.clientHeight,d=window.devicePixelRatio||1,id=season().id,c=$("snowfx");if(!W)return;
  if(!c){c=document.createElement("canvas");c.id="snowfx";sc.appendChild(c)}
  var k=id+W+"x"+H;
  if(k!==key||c.width!==Math.round(W*d)){key=k;c.width=Math.round(W*d);c.height=Math.round(H*d);F=[];G=[];C=[];for(var i=0;i<26;i++)C.push({x:i*(W+40)/26,y:H-44+(i*17%38),a:0,w:R(12,22)})}
  while(F.length<N[id])F.push(make(id,W,H));
  var x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
  var move=calm?0:W/(parseFloat(getComputedStyle(sc).getPropertyValue("--scr"))||6)*dt;
  /* снег копится на дороге и понемногу тает */
  if(id==="winter")C.forEach(function(p){
    p.x-=move;if(p.x<-20){p.x+=W+40;p.a*=.5}
    p.a=Math.max(0,p.a-dt*.022);
    if(p.a<.02)return;
    x.fillStyle="rgba(150,190,230,"+p.a*.3+")";x.beginPath();x.ellipse(p.x,p.y+1.5,p.w*1.15,2+p.a*3,0,0,7);x.fill();
    x.fillStyle="rgba(255,255,255,"+Math.min(.95,p.a+.15)+")";x.beginPath();x.ellipse(p.x,p.y,p.w*(.4+p.a*.6),1+p.a*3.5,0,0,7);x.fill();
  });
  window.__snow=C.reduce(function(t,p){return t+p.a},0)/(C.length||1);
  /* то, что уже упало: тает или исчезает */
  G=G.filter(function(f){f.x-=move;f.a-=dt*(id==="winter"?.4:.16);if(f.a<=0||f.x<-8)return false;
    if(id==="winter"){x.fillStyle="rgba(220,240,255,"+f.a*.8+")";x.beginPath();x.ellipse(f.x,f.y,f.r*(3-f.a*1.5),f.r*.6,0,0,7);x.fill()}else shape(x,id,f,f.a,f.p);
    return true});
  F.forEach(function(f,i){
    f.p+=dt*1.6;
    if(id==="summer"){f.x+=(Math.sin(f.p)*14-5)*dt;f.y+=Math.cos(f.p*.7)*f.v*dt;if(f.x<-5)f.x=W+5;if(f.y<20||f.y>H-55)f.y=R(40,H-70);shape(x,id,f,.45+Math.sin(f.p*2)*.3,0);return}
    f.y+=f.v*dt;f.x+=(Math.sin(f.p)*(id==="winter"?12:28)-(id==="winter"?8:16))*dt;if(f.x<-8)f.x=W+8;
    if(f.y>=f.g){
      if(id==="winter")C.forEach(function(p){if(Math.abs(p.x-f.x)<p.w)p.a=Math.min(1,p.a+(Math.sin(T/7)>-.3?.055:.008))});
      f.a=1;if(G.length<80)G.push(f);F[i]=make(id,W,H,true);return}
    shape(x,id,f,id==="winter"?.55+f.z*.45:.95,id==="winter"?f.p*.3:Math.sin(f.p)*1.2);
  });
  /* летом бабочки */
  if(id==="summer")for(var b=0;b<2;b++){var bx=(W*(.3+b*.45)+Math.sin(T*.6+b*3)*60),by=H*.5+Math.sin(T*1.7+b*2)*18,fl=Math.abs(Math.sin(T*11+b))*5+1;x.fillStyle=b?"#ff8a3d":"#ffd93d";x.beginPath();x.ellipse(bx-fl/2,by,fl,4,-.4,0,7);x.ellipse(bx+fl/2,by,fl,4,.4,0,7);x.fill();x.fillStyle="#333";x.fillRect(bx-.7,by-3,1.4,7)}
}
requestAnimationFrame(loop);
})();
/* ---------- Подсказки, доход без игрока, турнир, непогода, босс ---------- */
(function(){
var T=function(a,b,c){return L3(a,b,c||a)};
function M(){return S.more||(S.more={seen:0,hint:{},wk:null,base:0,boss:null,bday:0})}
var away=Date.now()-(M().seen||Date.now()),wx=null,nextWx=Date.now()+150000,shown="";
function busy(){return screen||document.querySelector(".modal:not([hidden])")}
function pop(id,html,then){var w=card(id,html+'<button class="tap" style="min-height:56px">'+T("Понятно","Зрозуміло","Got it")+'</button>');w.querySelector("button").onclick=function(){w.remove();if(then)then()}}
var HINT={orders:["Жми кнопку и выбирай заказ под ней.","Тисни кнопку й обирай замовлення під нею.","Tap the button and pick an order below."],city:["Здесь служба, районы, клиенты, турнир и крупные заказы.","Тут служба, райони, клієнти, турнір і великі замовлення.","Company, districts, regulars, tournament and big orders are here."],veh:["Нет денег на транспорт? Его можно взять в кредит.","Немає грошей на транспорт? Його можна взяти в кредит.","No money for a ride? You can buy it on credit."],up:["Прокачка повышает доход и выносливость.","Прокачка підвищує дохід і витривалість.","Upgrades raise your income and stamina."],wear:["Одевайся по сезону, иначе доход падает.","Вдягайся за сезоном, інакше дохід падає.","Dress for the season or your income drops."],q:["За задания и челленджи дают деньги и скины.","За завдання та челенджі дають гроші й скіни.","Quests and challenges give money and skins."]};
var WX={winter:[["🧊 Гололёд","🧊 Ожеледиця","🧊 Black ice"],["🌨️ Метель","🌨️ Заметіль","🌨️ Blizzard"]],other:[["⛈️ Ливень","⛈️ Злива","⛈️ Downpour"],["💨 Ураганный ветер","💨 Ураганний вітер","💨 Gale"]]};
function wxOn(){return wx&&Date.now()<wx.end}
var p0=cityPay;cityPay=function(){return p0()*(wxOn()?1.4:1)};
var e0=cityEn;cityEn=function(){return e0()*(wxOn()?1.3:1)};

function week(){return Math.floor((Date.now()/864e5+3)/7)}
function goal(){return M().goal||100}
function table(wk,frac){return [[T("Цель недели","Ціль тижня","Weekly goal"),goal()],[T("Ты","Ти","You"),S.orders-M().base]]}
function weekTick(){
  var m=M(),w=week();if(m.wk===w)return;
  if(m.wk!=null&&S.orders-m.base>=goal()){var r=r10(netNow()*200,10);S.money+=r;S.total+=r;say("🏆 "+T("Ты выиграл турнир недели! +","Ти виграв турнір тижня! +","You won the week! +")+fmt(r)+" $",false,5000)}
  if(m.wk!=null)m.goal=Math.max(100,Math.ceil((S.orders-m.base)*1.1));
  m.wk=w;m.base=S.orders;save();
}
var STAGE=[["📦 Склад: собрать груз","📦 Склад: зібрати вантаж",30,"📦 Warehouse: load up"],["🚚 Дорога: довезти","🚚 Дорога: довезти",50,"🚚 Road: deliver"],["🏢 Клиент: поднять на этаж","🏢 Клієнт: підняти на поверх",40,"🏢 Client: carry it upstairs"]];
var t0=doTrip;doTrip=function(a,x,y,auto){
  var r=t0(a,x,y,auto),b=M().boss;if(!r||!b||auto)return r;
  if(Date.now()>b.end){M().boss=null;say(T("Крупный заказ сорван","Велике замовлення зірвано","Big order failed"),true)}
  else if(++b.n>=STAGE[b.s][2]){b.s++;b.n=0;if(b.s>=STAGE.length){S.money+=b.rw;S.total+=b.rw;M().boss=null;say("👑 +"+fmt(b.rw)+" $",false,5000);snd("ach")}else snd("buy")}
  return r;
};
var WK=null,WKT=0;
function loadWeek(){
  if(Date.now()-WKT<30000)return;WKT=Date.now();
  var tg=window.Telegram&&window.Telegram.WebApp;
  if(!tg||!tg.initData){WK=false;return}
  fetch("https://tight-salad-f8a8rysak-top.dimau4804.workers.dev/score",{method:"POST",body:JSON.stringify({init:tg.initData,orders:Math.floor(S.orders),total:Math.floor(S.total),wk:S.more&&S.more.wk!=null?Math.floor(S.orders-S.more.base):0,wn:S.more?S.more.wk:null})})
  .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){if(!d.week)throw 0;WK=d;renderTab()},function(){WK=false});
}
function html(){
  var m=M(),b=m.boss,h="";
  if(wxOn())h+='<b>'+L3(wx.n[0],wx.n[1],wx.n[2])+' · '+Math.ceil((wx.end-Date.now())/1000)+' s</b><small>'+T("Оплата ×1,4, сил уходит на 30% больше","Оплата ×1,4, сил іде на 30% більше","Pay ×1.4, 30% more energy")+'</small>';
  h+='<b>👑 '+T("Крупный заказ","Велике замовлення","Boss order")+'</b>';
  if(b){var s=STAGE[b.s];h+='<div>'+(b.s+1)+'/3 · '+T(s[0],s[1],s[3])+': '+b.n+' / '+s[2]+'</div><div class="bar"><i style="width:'+b.n/s[2]*100+'%"></i></div><small>⏱ '+Math.max(0,Math.ceil((b.end-Date.now())/1000))+' s · '+fmt(b.rw)+' $</small>'}
  else if(S.day>=m.bday)h+='<button class="b main" data-y="boss">'+T("Взять: 3 этапа за 3 минуты","Взяти: 3 етапи за 3 хвилини","Take: 3 stages, 3 minutes")+'</button>';
  else h+='<small>'+T("Следующий в день ","Наступне в день ","Next on day ")+m.bday+'</small>';
  h+='<b>🏆 '+T("Турнир недели","Турнір тижня","Weekly tournament")+'</b>';
  table(m.wk,((Date.now()/864e5+3)%7)/7).forEach(function(r,i){h+='<div style="display:flex;justify-content:space-between"><span>'+(i+1)+'. '+r[0]+'</span><b>'+fmt(r[1])+' 📦</b></div>'});
  loadWeek();
  h+='<b>👥 '+T("Игроки этой недели","Гравці цього тижня","Players this week")+'</b>';
  if(!WK)h+='<small>'+(WK===false?T("Откройте игру через бота, чтобы увидеть игроков","Відкрийте гру через бота, щоб побачити гравців","Open the game via the bot to see players"):T("Загрузка…","Завантаження…","Loading…"))+'</small>';
  else{WK.week.forEach(function(r,i){h+='<div style="display:flex;justify-content:space-between"><span>'+(i+1)+'. '+String(r.name).replace(/[&<>"]/g,function(c){return"&#"+c.charCodeAt(0)+";"})+'</span><b>'+fmt(r.orders)+' 📦</b></div>'});h+='<small>'+T("Ваше место","Ваше місце","Your place")+': '+WK.wrank+'</small>'}
  return h;
}
document.addEventListener("click",function(ev){
  if(!ev.target.closest('[data-y="boss"]')||M().boss)return;
  M().boss={s:0,n:0,end:Date.now()+180000,rw:r10(netNow()*200,10)};M().bday=S.day+3;save();snd("buy");S.tab="orders";renderTab();window.scrollTo(0,0);
});
setInterval(function(){
  weekTick();var m=M(),now=Date.now();
  if(m.boss&&now>m.boss.end){m.boss=null;say(T("Крупный заказ сорван","Велике замовлення зірвано","Big order failed"),true)}
  if(screen)return;
  if(away>6e5&&S.started&&!busy()){var min=Math.min(480,away/60000),sum=r10(netNow()*min*.2,10);away=0;S.money+=sum;S.total+=sum;save();say("👋 "+T("Пока тебя не было: +","Поки тебе не було: +","While away: +")+fmt(sum)+" $",false,5000)}
  else if(away<=6e5||!S.started)away=0;
  if(!away)m.seen=now;
  if(0){var t=HINT[S.tab];if(t){m.hint[S.tab]=1;pop("hintPop",'<p>💡 '+T(t[0],t[1],t[2])+'</p>');save()}}
  if(now>nextWx){var l=WX[season().id==="winter"?"winter":"other"];wx={n:l[rndN(0,1)],end:now+60000};window.__wxEnd=wx.end;nextWx=now+600000;say(L3(wx.n[0],wx.n[1],wx.n[2]),true,4000)}
  cityDraw();
},500);
function cityDraw(){
  var m=M(),j=$("aMore");if(j){var e=$("more");if(!e){e=document.createElement("div");e.id="more";e.className="card";e.style.marginTop="12px";j.appendChild(e);shown=""}var h=html();if(h!==shown){e.innerHTML=h;shown=h}}
  var bl=$("bossLine");if(bl){var b=m.boss,l=[];
    if(b)l.push("👑 "+(b.s+1)+"/3 · "+T(STAGE[b.s][0],STAGE[b.s][1],STAGE[b.s][3])+": "+b.n+" / "+STAGE[b.s][2]+" · ⏱ "+Math.max(0,Math.ceil((b.end-Date.now())/1000))+" s");
    if(wxOn())l.push(L3(wx.n[0],wx.n[1],wx.n[2])+" · ×1,4");
    bl.textContent=l.join(" | ")}
}
tabHooks.push(cityDraw);
setInterval(function(){if(!away)save()},5000);
})();
/* === Открытие по уровням, друг, маршрут, случаи === */
(function(){
var st=document.createElement("style");
st.textContent=".xbtn{position:fixed;right:12px;z-index:8;width:52px;height:52px;border-radius:50%;border:2px solid var(--fg);background:var(--surface);font-size:24px}body.inscreen .xbtn{display:none}#xm{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px}#xm>div{background:var(--surface);color:var(--fg);border-radius:20px;padding:16px;width:100%;max-width:340px;text-align:center}#xm button:not(.pt){display:block;width:100%;margin-top:8px;padding:12px;border-radius:12px;border:0;background:#ffc244;color:#222;font-weight:700}#xm .map{position:relative;height:220px;background:#00a08222;border-radius:12px}#xm .pt{position:absolute;width:48px;height:48px;margin:-24px;border-radius:50%;border:2px solid #00a082;background:#fff;color:#222;font-weight:700}";
document.head.appendChild(st);
function modal(h){var m=document.createElement("div");m.id="xm";m.innerHTML="<div>"+h+"</div>";document.body.appendChild(m);var c=m.firstElementChild;c.style.pointerEvents="none";setTimeout(function(){c.style.pointerEvents=""},1000);return m}
function close(){var m=$("xm");if(m)m.remove()}
function pay(k){var r=r10(netNow()*k,10);S.money+=r;S.total+=r;save();say("+"+fmt(r)+" $");snd("buy")}
function btn(icon,label,bottom,fn){var b=document.createElement("button");b.className="xbtn";b.textContent=icon;b.setAttribute("aria-label",label);b.style.bottom=bottom+"px";b.onclick=fn;document.body.appendChild(b);return b}

/* открытие по числу заказов */
var LOCK={q:20,city:100};
function gate(){
  function set(el,n){if(!el)return;var l=S.orders<n;el.style.display="";el.classList.toggle("locked",l);if(l){el.setAttribute("data-need",n);el.setAttribute("aria-disabled","true")}else{el.removeAttribute("data-need");el.removeAttribute("aria-disabled")}}
  for(var k in LOCK)set(document.querySelector('[data-act="tab:'+k+'"]'),LOCK[k]);
  set($("more"),300);set(rb,50);
}
document.addEventListener("click",function(e){
  var el=e.target.closest&&e.target.closest(".locked[data-need]");if(!el)return;
  e.preventDefault();e.stopImmediatePropagation();
  var n=el.getAttribute("data-need");
  say("🔒 "+L3("Откроется после "+n+L3(" заказов"," замовлень"," orders"),"Відкриється після "+n+" замовлень","Unlocks after "+n+" orders")+" ("+S.orders+"/"+n+")",true);
},true);

/* маршрут */
var next=0;
function route(){
  if($("xm"))return;
  if(Date.now()<next)return say(L3("Новый маршрут через ","Новий маршрут через ","Next route in ")+Math.ceil((next-Date.now())/1000)+L3(" с"," с"," s"),true);
  if(S.energy<3)return say(L3("Мало энергии","Мало енергії","Low energy"),true);
  var me=[50,90],p=[];
  [[18,22],[50,18],[82,25],[20,55],[78,58],[50,50]].sort(function(){return Math.random()-.5}).slice(0,3).forEach(function(a){p.push(a)});
  function len(o){var c=me,s=0;o.forEach(function(i){s+=Math.hypot(p[i][0]-c[0],(p[i][1]-c[1])*.7);c=p[i]});return s}
  var best=Math.min.apply(null,[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].map(len)),order=[];
  var m=modal('<b>'+L3("Выбери самый короткий путь","Обери найкоротший шлях","Pick the shortest way")+'</b><div class="map"><span style="position:absolute;left:50%;top:90%;margin:-14px;font-size:24px">🛵</span>'+p.map(function(a,i){return '<button class="pt" data-i="'+i+'" style="left:'+a[0]+'%;top:'+a[1]+'%">📦</button>'}).join("")+'</div><button data-x>'+L3("Отмена","Скасувати","Cancel")+'</button>');
  m.onclick=function(e){
    var b=e.target.closest("button");if(!b)return;
    if(b.hasAttribute("data-x"))return close();
    if(b.disabled)return;
    b.disabled=true;order.push(+b.dataset.i);b.textContent=order.length;
    if(order.length<3)return;
    S.energy-=3;next=Date.now()+90000;close();
    var ok=len(order)<=best+.5;pay(ok?25:8);if(!ok)say(L3("Был путь короче","Був коротший шлях","There was a shorter way"));
  };
}
var rb=btn("🗺️","Маршрут",170,route);

/* друг: бонус получает приглашённый */
var GAME_URL="https://t.me/rysak_express_bot"; /* сюда ссылку вида https://t.me/ваш_бот/игра */
btn("🤝","Пригласить друга",230,function(){
  var u=GAME_URL||location.href.split("#")[0];
  u+=GAME_URL?"?startapp=ref":"#ref";
  var old=document.getElementById("inv");if(old)old.remove();
    var link=u,d=document.createElement("div");d.id="inv";
    d.style.cssText="position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:20px";
    d.innerHTML='<div style="background:var(--surface);color:var(--fg);border-radius:18px;padding:18px;width:100%;max-width:360px;display:flex;flex-direction:column;gap:10px;text-align:center"><b>🤝 '+L3("Пригласить друга","Запросити друга","Invite a friend")+'</b><span>'+L3("Новый игрок получит 5 000 $","Новий гравець отримає 5 000 $","A new player gets 5,000 $")+'</span><a href="'+link+'" target="_blank" rel="noopener" style="color:#1a73e8;word-break:break-all">'+link+'</a><button type="button" class="b" id="invCopy">'+L3("Скопировать ссылку","Скопіювати посилання","Copy link")+'</button><button type="button" class="b main" id="invSend">'+L3("Отправить в Telegram","Надіслати в Telegram","Send via Telegram")+'</button><button type="button" class="b plain" id="invX">'+L3("Закрыть","Закрити","Close")+'</button></div>';
    document.body.appendChild(d);
    d.querySelector("#invX").onclick=function(){d.remove()};
    d.querySelector("#invCopy").onclick=function(){var b=this,fail=function(){b.textContent=L3("Зажми ссылку и скопируй","Затисни посилання й скопіюй","Long-press the link to copy")};if(!navigator.clipboard)return fail();navigator.clipboard.writeText(link).then(function(){b.textContent=L3("Скопировано ✓","Скопійовано ✓","Copied ✓")},fail)};
    d.querySelector("#invSend").onclick=function(){window.open("https://t.me/share/url?url="+encodeURIComponent(u)+"&text="+encodeURIComponent(L3("Попробуй стать курьером!","Спробуй стати курʼєром!","Try being a courier!")),"_blank");};
});
var tg=window.Telegram&&Telegram.WebApp,sp=tg&&tg.initDataUnsafe&&tg.initDataUnsafe.start_param;
if((sp==="ref"||location.hash==="#ref"||/startapp=ref/.test(location.search))&&!S.f.ref&&S.orders<20){S.f.ref=1;S.money+=500;S.total+=500;save();say(L3("🤝 Подарок за приглашение: +500 $","🤝 Подарунок за запрошення: +500 $","🤝 Invite gift: +500 $"))}

/* случаи в дороге: [текст, надёжный выбор, рискованный, шанс, удача, неудача] */
var EV=[
["🐕 Злой пёс охраняет подъезд","Позвонить клиенту","Проскочить мимо",.6,"Пёс даже не проснулся","Пёс отобрал котлету"],
["🛗 Лифт сломан, 16 этаж","Ждать соседа","Бежать пешком",.65,"Клиент впечатлён","Застрял на 9-м, пицца остыла"],
["💵 У клиента нет сдачи","Принять по карте","Взять котом",.4,"Кот оказался породистым","Кот ушёл домой"],
["🧙 Бабушка просит донести картошку","Вежливо отказаться","Помочь",.7,"Бабушка дала пирожки и чаевые","В мешке оказалось 40 кг"],
["🌧️ Лужа размером с озеро","Объехать","Напрямик",.5,"Прошёл как катер","Носки плывут отдельно"],
["🎤 Клиент поёт в караоке","Оставить у двери","Спеть вместе",.55,"Дуэт года, щедрые чаевые","Соседи вызвали тишину"]];
var TR=[
[["🐕 Злий пес біля підʼїзду","Подзвонити клієнту","Проскочити",  "Пес навіть не прокинувся","Пес забрав котлету"],["🐕 An angry dog guards the door","Call the client","Sneak past","The dog slept","The dog took a cutlet"]],
[["🛗 Ліфт зламаний, 16 поверх","Чекати сусіда","Бігти пішки","Клієнт вражений","Застряг на 9-му"],["🛗 Lift broken, floor 16","Wait for a neighbour","Run upstairs","Client impressed","Gave up on floor 9"]],
[["💵 У клієнта немає решти","Взяти карткою","Взяти котом","Кіт породистий","Кіт пішов додому"],["💵 Client has no change","Take a card","Take the cat","A pedigree cat","The cat went home"]],
[["🧙 Бабуся просить донести картоплю","Відмовитись","Допомогти","Пиріжки та чайові","У мішку 40 кг"],["🧙 Granny needs help with potatoes","Decline","Help","Pies and a tip","The sack weighs 40 kg"]],
[["🌧️ Калюжа як озеро","Обʼїхати","Напряму","Пройшов як катер","Шкарпетки пливуть"],["🌧️ A puddle like a lake","Go around","Go through","Sailed across","Socks are swimming"]],
[["🎤 Клієнт співає караоке","Залишити біля дверей","Заспівати","Дует року","Сусіди проти"],["🎤 Client sings karaoke","Leave at the door","Sing along","Duet of the year","Neighbours object"]]];
function ce(c,ru,uk,en){return [ru,uk,en].map(function(a){return [a[0],a[1],a[2],c,a[3],a[4]]})}
var CE={cai:ce(.5,["🐪 Верблюд перекрыл дорогу","Объехать","Угостить","Верблюд уступил","Верблюд съел чек"],["🐪 Верблюд перекрив дорогу","Обʼїхати","Пригостити","Верблюд поступився","Верблюд зʼїв чек"],["🐪 A camel blocks the road","Go around","Feed it","It moved","It ate the receipt"]),
prg:ce(.6,["📸 Туристы просят фото","Отказать","Позировать","Щедрые чаевые","Пицца остыла"],["📸 Туристи просять фото","Відмовити","Позувати","Щедрі чайові","Піца охолола"],["📸 Tourists want a photo","Refuse","Pose","Generous tip","Cold pizza"]),
tok:ce(.55,["🤖 Робот-консьерж задаёт загадку","Позвонить","Отгадать","Робот в восторге","Робот обиделся"],["🤖 Робот-консьєрж загадує загадку","Подзвонити","Відгадати","Робот у захваті","Робот образився"],["🤖 A robot concierge has a riddle","Call","Solve it","Robot delighted","Robot offended"])};
function ev(){
  if(S.quiet||$("xm")||$("xPlay")||document.hidden||document.body.classList.contains("inscreen")||S.orders<30||!tapping())return;
  var li={uk:0,en:1}[S.lang],list=EV.map(function(e,i){return li===undefined?e:[TR[i][li][0],TR[i][li][1],TR[i][li][2],e[3],TR[i][li][3],TR[i][li][4]]});
  if(CE[cid()]&&Math.random()<.4)list=[CE[cid()][li===undefined?0:li+1]];
  var v=list[Math.floor(Math.random()*list.length)];
  var m=modal('<b>'+v[0]+'</b><button data-c="0">'+v[1]+' '+L3("(мало, но точно)","(мало, але точно)","(small, safe)")+'</button><button data-c="1">'+v[2]+' '+L3("(риск)","(ризик)","(risk)")+'</button>');
  m.onclick=function(e){
    var c=e.target.dataset.c;if(c==null)return;close();
    if(c==="0")return pay(6);
    if(Math.random()<v[3]){pay(20);say(v[4])}else{S.energy=Math.max(0,S.energy-4);save();say(v[5]+" (−4 ⚡)",true)}
  };
}
var evA=0;setInterval(function(){if(tapping()&&++evA>=450&&calmEv()){evA=0;lastEv=Date.now();ev()}},1000);
var row=document.createElement("div");row.id="xrow";
var cs=document.createElement("style");
cs.textContent="#bag,#bagBtn{display:none!important}#xrow{display:flex;gap:8px;margin-top:10px}#xrow button{flex:1;min-width:0;padding:10px 4px;border-radius:14px;border:2px solid #00a082;background:var(--surface);color:var(--fg);font:700 13px sans-serif}";
document.head.appendChild(cs);
var friend=document.querySelector('.xbtn[aria-label="Пригласить друга"]'),bb=document.createElement("button");

bb.onclick=function(){$("bag").click()};
[rb,friend,bb].forEach(function(b){b.type="button";b.className="";b.style.bottom="";row.appendChild(b)});
function place(){rb.textContent=L3("🗺️ Маршрут","🗺️ Маршрут","🗺️ Route");friend.textContent=L3("🤝 Друг","🤝 Друг","🤝 Friend");bb.textContent=L3("🎒 Рюкзак","🎒 Рюкзак","🎒 Backpack");var c=document.querySelector("#view .rcard");if(S.tab==="orders"&&c)c.parentNode.insertBefore(row,c)}
tabHooks.push(place);place();
/* === Бонусы столиц, переводы, скины, обучение === */
var PK={prg:["tip",8],vie:["tip",10],mad:["pay",8],ank:["en",10],cai:["pay",10],was:["pay",12],pek:["en",15],sel:["pay",12],tok:["en",20],bsb:["tip",15],ast:["pay",15]};
function pk(t){var p=PK[cid()];return p&&p[0]===t?p[1]/100:0}
var tc0=tipChance;tipChance=function(){return tc0()+pk("tip")};
window.__pk=pk;
var dt0=doTrip;doTrip=function(){var b=S.money,r=dt0.apply(this,arguments),d=S.money-b,k=pk("pay");if(d>0&&k){var x=Math.round(d*k);S.money+=x;S.total+=x}return r};
var NM={tip:["чаевые чаще на ","чайові частіше на ","tips more often: +"],pay:["оплата +","оплата +","pay +"],en:["энергии уходит меньше на ","енергії йде менше на ","less energy: "]};
for(var id in PK)["ru","uk","en"].forEach(function(l,i){XT[l]["p_"+id]=NM[PK[id][0]][i]+PK[id][1]+"%"});
var vp0=vpic;vpic=function(v){var k=SKN[S.skin],s=vp0(v);return k&&k.j&&k.j.charAt(0)==="#"?s.replace(/#ffc244/g,k.j):s};
var TIPS={rb:[50,"🗺️ Открыт маршрут: выбирай короткий путь","🗺️ Відкрито маршрут: обирай короткий шлях","🗺️ Route unlocked: pick the shortest way"],city:[100,"🏙️ Открыт «Город»","🏙️ Відкрито «Місто»","🏙️ City unlocked"],q:[20,"📅 Открыты задания","📅 Відкрито завдання","📅 Quests unlocked"],more:[300,"🏆 Открыты служба и турнир","🏆 Відкрито службу й турнір","🏆 Service and tournament unlocked"]};
setInterval(function(){
  for(var k in TIPS){var v=TIPS[k];if(S.orders>=v[0]&&!S.f["u_"+k]){S.f["u_"+k]=1;save();say(L3(v[1],v[2],v[3]),false,5000);break}}
  if(!S.f.allcap&&S.cities&&Object.keys(PK).every(function(i){return S.cities[i]})){S.f.allcap=1;S.money+=50000000;S.total+=50000000;save();say("👑 "+L3("Все новые столицы твои","Усі нові столиці твої","All new capitals are yours")+": +50 000 000 $",false,6000)}
},4000);
/* штрафы: отчёт раз в неделю (7 игровых дней) */
setInterval(function(){
  var w=Math.floor((S.day-1)/7);
  if(S.fineW==null){S.fineW=w;save()}
  if(w===S.fineW||$("xm")||document.hidden||document.body.classList.contains("inscreen"))return;
  if(S.quiet){var am=Math.min(Math.floor(S.money),r10(netNow()*rndN(40,70),10));if(am>0){S.money-=am;fineLog(am)}}
  var f=S.fw;S.fineW=w;S.fw=null;save();
  if(!f)return;
  var m=modal('<b>🧾 '+L3("Штрафы за неделю","Штрафи за тиждень","Fines this week")+'</b><p>'+L3("Штрафов: ","Штрафів: ","Count: ")+f[0]+'<br>'+L3("Уже списано: ","Уже списано: ","Already paid: ")+fmt(f[1])+' $</p><button>OK</button>');
  m.onclick=function(e){if(e.target.tagName==="BUTTON")close()};
},1000);
window.fineLog=function(x){S.fw=S.fw||[0,0];S.fw[0]++;S.fw[1]+=x};
/* === Кредит на транспорт === */
function T3c(r,u,e){return L3(r,u,e)}
function crCards(){
  if(S.tab!=="veh")return;S.cr=S.cr||{};
  VEH.forEach(function(v){
    var card=document.querySelector("#view .v-"+v.id);if(!card||!v.buy)return;
    var c=S.cr[v.id],d=document.createElement("div"),b=document.createElement("button");
    b.type="button";b.className="b";
    if(!S.veh[v.id]&&!reqMet(v)){
      if(!card.querySelector(".lock")){var n=v.req.lvl;d.className="btns lock";
        d.innerHTML='<p class="where" style="margin:0;font-weight:800;text-align:center">🔒 '+L3("Откроется на уровне ","Відкриється на рівні ","Unlocks at level ")+n+' · '+L3("заказы ","замовлення ","orders ")+fmt(Math.min(S.orders||0,LVLS[n-2]))+' / '+fmt(LVLS[n-2])+'</p>';
        card.appendChild(d)}
      return;
    }
    if(c){
      d.innerHTML='<p class="where">💳 '+T3c("Осталось","Залишилось","Left")+": "+fmt(c.left)+" $. "+T3c("Платёж раз в неделю","Платіж раз на тиждень","Weekly payment")+": "+fmt(Math.min(c.pay,c.left))+" $"+(c.miss?". ⚠️ "+T3c("Есть предупреждение","Є попередження","Warned"):"")+"</p>";
      b.textContent=T3c("Погасить всё","Погасити все","Pay off")+" "+fmt(c.left)+" $";b.disabled=S.money<c.left;b.setAttribute("data-cost",c.left);
      b.onclick=function(){if(S.money<c.left)return;S.money-=c.left;delete S.cr[v.id];save();snd("buy");renderTab()};
    }else if(S.veh[v.id]!=="own"&&(S.crBan||0)>S.day){
      d.innerHTML='<p class="where">🚫 '+T3c("Банк не даёт кредит до дня ","Банк не дає кредит до дня ","No credit until day ")+S.crBan+'</p>';card.appendChild(d);return;
    }else if(S.veh[v.id]!=="own"){
      var price=vp(v).buy,total=Math.round(price*1.1),pay=Math.ceil(total/10);
      b.textContent="💳 "+T3c("В кредит: взнос","У кредит: внесок","On credit: down")+" "+fmt(pay)+" $ + "+T3c("9 платежей раз в неделю","9 платежів раз на тиждень","9 weekly payments");
      b.setAttribute("data-cost",pay);b.disabled=S.money<pay;
      b.onclick=function(){
        if(S.money<pay||(S.crBan||0)>S.day||!reqMet(v))return;
        S.money-=pay;
        if(S.veh[v.id]==="rent"){S.money+=S.dep[v.id]||0;S.dep[v.id]=0}
        S.veh[v.id]="own";S.cur=v.id;S.cr[v.id]={left:total-pay,pay:pay,miss:0};save();snd("buy");renderTab();
      };
    }else return;
    b.style.minHeight="48px";d.appendChild(b);card.appendChild(d);
  });
}
function crWeek(){
  var w=Math.floor((S.day-1)/7);
  if(S.crW==null){S.crW=w;save()}
  if(w===S.crW||$("xm")||document.hidden||document.body.classList.contains("inscreen"))return;
  S.crW=w;var msg=[];
  Object.keys(S.cr||{}).forEach(function(id){
    var c=S.cr[id],p=Math.min(c.pay,c.left),n=t("v."+id+".n");
    if(S.money>=p){S.money-=p;c.left-=p;msg.push("✅ "+n+": −"+fmt(p)+" $");if(c.left<=0)delete S.cr[id]}
    else if(!c.miss){c.miss=1;msg.push("⚠️ "+n+": "+T3c("нет денег на платёж. Предупреждение! В следующий раз заберём.","немає грошей на платіж. Попередження! Наступного разу заберемо.","payment missed. Warning! Next time we take it."))}
    else{delete S.cr[id];S.crBan=S.day+30;S.veh[id]=null;if(S.cur===id)S.cur="foot";msg.push("🚫 "+n+": "+T3c("транспорт забрали за неуплату","транспорт забрали за несплату","repossessed"))}
  });
  save();if(!msg.length)return;renderTab();
  var m=modal("<b>💳 "+T3c("Кредит","Кредит","Loan")+"</b><p>"+msg.join("<br>")+"</p><button>OK</button>");
  m.onclick=function(e){if(e.target.tagName==="BUTTON")close()};
}
tabHooks.push(crCards);crCards();setInterval(crWeek,1000);
/* === Мастерская: тюнинг и покраска за время === */
var PAINT=["#e5484d","#3c7ac4","#00a082","#ffc244","#8a63c4","#2b2e34"],BODY={bike:["#00a082"],escooter:["#00a082"],moped:["#d93a40","#b92d34"],car:["#3c7ac4","#2c5f9e"],rollers:["#8257e6"],ebike:["#2f80ed"],cargo:["#00a082"],van:["#e0405a","#a82c42"],drone:["#3c7ac4"]};
var vp1=vpic;vpic=function(v){var s=vp1(v),c=(S.paint||{})[v];if(c&&BODY[v])BODY[v].forEach(function(o){s=s.replace(new RegExp('(r="7" fill=")?'+o,"g"),function(m,bag){return bag?m:c})});return s};
var PARTS=[[2,"золотые диски","золоті диски","gold hubs"],[4,"скоростные полосы","швидкісні смуги","speed stripes"],[6,"мощная фара","потужна фара","bright headlight"],[8,"неоновая подсветка","неонове підсвічування","neon glow"],[10,"корона мастера","корона майстра","master crown"]];
var vp2=vpic;vpic=function(v){
  var s=vp2(v),lv=v==="foot"?0:vl(v),W={bike:[92,228,94],escooter:[96,222,109],moped:[92,232,106],car:[86,230,103],ebike:[92,228,94],cargo:[64,266,97],van:[76,244,103]}[v];
  var under='<ellipse cx="160" cy="127" rx="130" ry="7" fill="#000" opacity=".18"/><path d="M12 130H308" stroke="#8b929c" stroke-width="3" stroke-dasharray="22 14" opacity=".5"/>',over="";
  if(lv>=8)under+='<ellipse cx="160" cy="124" rx="110" ry="9" fill="#2ef2c0" opacity=".55"/>';
  if(W&&lv>=2)[W[0],W[1]].forEach(function(x){over+='<circle cx="'+x+'" cy="'+W[2]+'" r="8" fill="#ffd23f" stroke="#a87400" stroke-width="2"/>'});
  if(lv>=4)over+='<path d="M8 58h34M2 76h44M14 94h24" stroke="#ff7a1a" stroke-width="5" stroke-linecap="round" fill="none"/>';
  if(lv>=6)over+='<path d="M262 74L318 58V100Z" fill="#fff3b0" opacity=".55"/>';
  if(lv>=10)over+='<path d="M146 20V4l9 9 7-11 7 11 9-9v16z" fill="#ffd23f" stroke="#a87400" stroke-width="2"/>';
  if(S.broken&&S.broken[v])over+='<g fill="#8b929c" opacity=".75"><circle cx="258" cy="46" r="10"/><circle cx="272" cy="30" r="13"/><circle cx="290" cy="14" r="9"/></g><text x="24" y="34" font-size="30">🔧</text>';
  return s.replace(/<svg[^>]*>/,function(m){return m+under}).replace("</svg>",over+"</svg>");
};
tabHooks.push(function(){
  if(S.tab!=="veh")return;
  VEH.forEach(function(v){
    var box=document.querySelector("#view .v-"+v.id+" .tune");if(!box||box.querySelector(".nextpart"))return;
    var n=PARTS.filter(function(p){return p[0]>vl(v.id)})[0];
    box.insertAdjacentHTML("beforeend",'<p class="where nextpart">'+(n?"🎁 "+L3("Ур. ","Рів. ","Lv. ")+n[0]+": "+L3(n[1],n[2],n[3]):"👑 "+L3("Все детали собраны","Усі деталі зібрано","All parts collected"))+'<br>'+L3("Тюнинг снижает шанс поломки","Тюнінг зменшує шанс поломки","Tuning lowers breakdown chance")+'</p>');
  });
});
var GAR=["bike","escooter","moped","car","rollers","ebike","cargo","van","drone"],
ACC={flag:[3000,0,L3("Флажок","Прапорець","Flag")],basket:[5000,0,L3("Корзина","Кошик","Basket")],sticker:[0,500,L3("Наклейка-звезда","Наліпка-зірка","Star sticker")]};
function hist(v){S.hist=S.hist||{};return S.hist[v]||(S.hist[v]={n:0,e:0,b:0})}
function rankName(n){return n>=1000?L3("Ветеран","Ветеран","Veteran"):n>=200?L3("Бывалый","Бувалий","Seasoned"):L3("Новичок","Новачок","Rookie")}
function accName(k,v){return k==="basket"&&v==="car"?L3("Багажник на крышу","Багажник на дах","Roof rack"):ACC[k][2]}
function has(v,k){return !!(S.acc&&S.acc[v]&&S.acc[v][k])}
var vp3=vpic;vpic=function(v){
  var s=vp3(v),o="",car=v==="car"||v==="van";if(GAR.indexOf(v)<0)return s;
  if(has(v,"flag"))o+='<path d="M48 96V28" stroke="#4a5059" stroke-width="3"/><path d="M48 28L20 36L48 46Z" fill="#e5484d"/>';
  if(has(v,"basket"))o+=car?'<path d="M134 30H226M146 30v8M214 30v8" stroke="#4a5059" stroke-width="4"/><rect x="156" y="14" width="44" height="16" rx="3" fill="#c58c5e"/>':'<path d="M226 52h34l-6 22h-22z" fill="#c58c5e" stroke="#6b4a2b" stroke-width="2"/>';
  if(has(v,"sticker"))o+='<text x="'+(car?102:150)+'" y="'+(car?94:106)+'" font-size="18">⭐</text>';
  if(v==="moped"&&S.retroDone)o+='<text x="104" y="46" font-size="16" font-weight="700" fill="#a87400">RETRO</text>';
  var nm=(S.plate||{})[v];
  if(nm)o+='<rect x="184" y="2" width="84" height="19" rx="4" fill="#fff" stroke="#22252a" stroke-width="2"/><text x="226" y="16" font-size="13" font-weight="700" text-anchor="middle" fill="#22252a">'+esc(nm)+'</text>';
  return s.replace("</svg>",function(){return o+"</svg>"});
};
function free(){return !(modal||screen||paused()||S.quiet||$("tut")||$("xPop"))}
function namePlate(v){
  if($("brk"))return;
  var w=card("brk",'<h3>'+L3("Имя на номере","Імʼя на номері","Name plate")+'</h3><input maxlength="8" style="width:100%;font-size:20px;padding:10px;box-sizing:border-box"><button class="tap" style="min-height:56px">OK</button>');
  var i=w.querySelector("input");i.value=(S.plate||{})[v]||"";
  w.querySelector("button").onclick=function(){S.plate=S.plate||{};S.plate[v]=i.value.trim().slice(0,8);w.remove();save();renderTab()};
}
function buyAcc(v,k){
  var a=ACC[k];if(has(v,k)||hist(v).n<a[1]||S.money<a[0])return;
  S.money-=a[0];S.acc=S.acc||{};(S.acc[v]=S.acc[v]||{})[k]=1;snd("buy");save();update();renderTab();
}
function raceChance(){return Math.min(.9,.3+.1*vehicle().spd+.03*vl(S.cur))}
var raceAt=Date.now();
function race(){
  if($("brk"))return;
  var p=raceChance(),prize=r10(netNow()*15,10),bet=r10(netNow()*5,10);
  var w=card("brk",'<h3>🏁 '+L3("Соперник зовёт наперегонки","Суперник кличе навипередки","A rival wants to race")+'</h3><p>'+L3("Шанс победы: ","Шанс перемоги: ","Win chance: ")+Math.round(p*100)+'%. +'+fmt(prize)+' $ / −'+fmt(bet)+' $</p><button class="tap" data-r="go" style="min-height:64px">'+L3("Гнать!","Гнати!","Race!")+'</button><button class="b plain" data-r="no">'+L3("Не сейчас","Не зараз","Not now")+'</button>');
  w.querySelectorAll("button").forEach(function(b){b.onclick=function(){
    w.remove();if(b.getAttribute("data-r")!=="go")return;
    if(Math.random()<p){S.money+=prize;S.total+=prize;say("🏆 +"+fmt(prize)+" $");snd("ach")}
    else{var c=Math.min(S.money,bet);S.money-=c;say("🐢 −"+fmt(c)+" $",true);snd("bad")}
    save();update();
  }});
}
var tr1=doTrip;doTrip=function(a,x,y,auto){
  var m=S.money,v=S.cur,r=tr1(a,x,y,auto);if(!r)return r;
  var gain=Math.max(0,S.money-m);
  if(S.retroDone){S.money+=gain*.05;S.total+=gain*.05;gain*=1.05}
  var h=hist(v);h.n++;h.e+=gain;
  if(!S.retroDone&&(S.retro||0)<6&&S.orders>=150&&Math.random()<.004){S.retro=(S.retro||0)+1;say("🔩 "+L3("Деталь ретро-мопеда: ","Деталь ретро-мопеда: ","Retro moped part: ")+S.retro+"/6");save()}
  if(!auto&&v!=="foot"&&S.orders>=150&&Date.now()-raceAt>300000&&Math.random()<.02&&free()&&calmEv()){raceAt=lastEv=Date.now();race()}
  return r;
};
function restore(){
  var price=r10(netNow()*100,10);
  if(S.retroDone||(S.retro||0)<6||S.money<price)return;
  S.money-=price;S.retroDone=1;snd("ach");say("🛵 "+L3("Ретро-мопед восстановлен!","Ретро-мопед відновлено!","Retro moped restored!"));save();update();renderTab();
}
function btnG(g,txt,off){return '<button type="button" class="b plain" data-g="'+g+'"'+(off?" disabled":"")+'>'+txt+'</button> '}
tabHooks.push(function(){
  if(S.tab!=="veh"||!document.querySelector("#view .list"))return;
  VEH.forEach(function(v){
    var id=v.id,c=document.querySelector("#view .v-"+id);if(!c||c.querySelector(".gar"))return;
    var h=hist(id),o='<p class="where">📒 '+rankName(h.n)+' · '+L3("рейсов ","рейсів ","trips ")+fmt(h.n)+' · '+fmt(h.e)+' $ · 🔧 '+h.b+'</p>';
    if(GAR.indexOf(id)>=0&&S.veh[id]==="own"){
      o+=btnG("name:"+id,"🏷️ "+L3("Имя","Імʼя","Name"));
      for(var k in ACC){var a=ACC[k];if(!has(id,k))o+=btnG("acc:"+id+":"+k,accName(k,id)+" · "+(a[1]?L3("за "+a[1]+" рейсов","за "+a[1]+" рейсів","at "+a[1]+" trips"):fmt(a[0])+" $"),h.n<a[1]||S.money<a[0])}
    }
    c.insertAdjacentHTML("beforeend",'<div class="gar">'+o+'</div>');
  });
  var list=document.querySelector("#view .list");
  if(!$("retro")){var p=r10(netNow()*100,10),n=S.retro||0;
    list.insertAdjacentHTML("beforeend",'<div class="card" id="retro"><h3>🛵 '+L3("Ретро-мопед со свалки","Ретро-мопед зі звалища","Scrapyard retro moped")+'</h3><p>'+(S.retroDone?L3("Восстановлен: +5% дохода с каждого рейса.","Відновлено: +5% доходу з кожного рейсу.","Restored: +5% income on every trip."):L3("Детали находятся в рейсах после 150 заказов: ","Деталі трапляються в рейсах після 150 замовлень: ","Parts drop on trips after 150 orders: ")+n+"/6")+'</p>'+(!S.retroDone&&n>=6?btnG("restore",L3("Восстановить: ","Відновити: ","Restore: ")+fmt(p)+" $",S.money<p):"")+'</div>')}
});
document.addEventListener("click",function(e){
  var el=e.target.closest&&e.target.closest("[data-g]");if(!el)return;
  var a=el.getAttribute("data-g").split(":");
  if(a[0]==="name")namePlate(a[1]);else if(a[0]==="acc")buyAcc(a[1],a[2]);else restore();
});
function wsLeft(){return Math.max(0,Math.ceil((S.ws.end-Date.now())/1000))}
function wsStart(job,sec,price){
  if(S.ws)return say(L3("Мастерская занята","Майстерня зайнята","Workshop is busy"),true);
  if(S.money<price)return say(L3("Не хватает денег","Бракує грошей","Not enough money"),true);
  S.money-=price;job.end=Date.now()+sec*1000;S.ws=job;save();snd("buy");renderTab();
}
function wsCards(){
  if(S.tab!=="veh")return;
  VEH.forEach(function(v){
    var card=document.querySelector("#view .v-"+v.id);if(!card||!BODY[v.id]||S.veh[v.id]!=="own")return;
    var d=document.createElement("div");
    if(S.ws&&S.ws.id===v.id)d.innerHTML='<p class="where">🔧 '+(S.ws.c?L3("Красим","Фарбуємо","Painting"):L3("Тюнингуем","Тюнінгуємо","Tuning"))+': <b id="wsT">'+wsLeft()+'</b> '+L3("с","с","s")+'</p>';
    var old=card.querySelector('[data-act^="tune:"]');
    if(old){
      var price=tcost(v.id),b=old.cloneNode(true);
      b.removeAttribute("data-act");b.disabled=S.money<price;old.replaceWith(b);
      
      b.onclick=function(){if(S.money<price)return;S.money-=price;S.vlv[v.id]=(S.vlv[v.id]||0)+1;qAdd("up",1);snd("buy");say(t("tune.done",[t("v."+v.id+".n"),S.vlv[v.id]]));checkAch();save();renderTab()};
    }
    var cost=Math.round(v.buy*.05),row=document.createElement("div");
    row.style.cssText="display:flex;gap:8px;flex-wrap:wrap";
    d.insertAdjacentHTML("beforeend",'<p class="where">🎨 '+L3("Покраска","Фарбування","Paint")+": "+fmt(cost)+" $</p>");
    PAINT.forEach(function(c){
      var p=document.createElement("button");p.type="button";p.setAttribute("aria-label",c);
      p.style.cssText="width:42px;height:42px;border-radius:50%;border:3px solid #fff;background:"+c;
      p.onclick=function(){if(S.money<cost)return say(L3("Не хватает денег","Бракує грошей","Not enough money"),true);S.money-=cost;S.paint=S.paint||{};S.paint[v.id]=c;save();snd("buy");renderTab()};row.appendChild(p);
    });
    d.appendChild(row);card.appendChild(d);
  });
}
setInterval(function(){
  if(!S.ws)return;
  var j=S.ws;S.ws=null;
  if(j.c){S.paint=S.paint||{};S.paint[j.id]=j.c}else S.vlv[j.id]=(S.vlv[j.id]||0)+1;
  save();snd("ach");say("✅ "+t("v."+j.id+".n")+": "+L3("готово","готово","done"));
  if(S.tab==="veh")renderTab();
},1000);
tabHooks.push(wsCards);wsCards();
/* защита от случайных нажатий: окна ждут паузы в тапах */
var tapAt=0,waiting=false;
document.addEventListener("pointerdown",function(e){if(e.target.closest&&e.target.closest("#tap"))tapAt=Date.now()},true);
function guard(el){el.style.pointerEvents="auto";var kids=el.firstElementChild;if(!kids)return;kids.style.pointerEvents="none";setTimeout(function(){kids.style.pointerEvents=""},700)}
function calm(fn){if(Date.now()-tapAt<1500)return void setTimeout(function(){calm(fn)},500);fn()}
var openedAt=Date.now();
var sm0=showModal;showModal=function(x){
  if(waiting||Date.now()-openedAt<120000)return;
  sm0(x);guard($("modal"));
};
/* === Небо, солнце, луна, звёзды и дальний город === */
(function(){
var st=document.createElement("style");
st.textContent="#sky2,#sky2 svg{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}#sky2 i{position:absolute;border-radius:50%;transition:left 1s linear,top 1s linear}#sky2 .st{opacity:var(--n);transition:opacity 1s}#sky2 .wn{opacity:var(--n)}";
document.head.appendChild(st);
var K=[[0,"#0b1030","#25315c"],[5,"#1b2350","#5a4a80"],[7,"#7fa8e8","#ffc7a0"],[10,"#5fb0f5","#d7efff"],[16,"#6db4ee","#e8f4ff"],[19,"#5a5fb0","#ff9a62"],[21,"#1e2456","#6a4a86"],[24,"#0b1030","#25315c"]];
function mix(a,b,k){var o="#";for(var i=1;i<7;i+=2){var x=parseInt(a.substr(i,2),16),y=parseInt(b.substr(i,2),16);o+=("0"+Math.round(x+(y-x)*k).toString(16)).slice(-2)}return o}
var stars="",town="",win="";
for(var i=0;i<34;i++)stars+='<circle cx="'+(i*83%400)+'" cy="'+(i*37%95)+'" r="'+(i%5?0.8:1.5)+'" fill="#fff"/>';
for(var x=0,n=0;x<400;x+=26,n++){
  var h=34+(n*47%52),y=145-h;
  town+='<rect x="'+x+'" y="'+y+'" width="23" height="'+h+'" rx="2" fill="'+(n%2?"#6f7fa8":"#8492b8")+'"/>'+(n%3==0?'<path d="M'+x+' '+y+'l11.5-12 11.5 12z" fill="#5d6a90"/>':n%3==1?'<path d="M'+(x+11)+' '+y+'v-11" stroke="#5d6a90" stroke-width="2"/>':'');
  for(var r=y+6;r<138;r+=11)for(var c=0;c<2;c++){var d='<rect x="'+(x+4+c*10)+'" y="'+r+'" width="5" height="6" fill="';town+=d+'#cfd8ee"/>';if((n+r+c)%3)win+=d+'#ffd873"/>'}
}
function draw(){
  var sc=$("scene");if(!sc)return;
  var e=$("sky2");
  if(!e){
    e=document.createElement("div");e.id="sky2";
    e.innerHTML='<svg class="st" viewBox="0 0 400 214" preserveAspectRatio="none">'+stars+'</svg><i></i><svg viewBox="0 0 400 214" preserveAspectRatio="none">'+town+'<g class="wn">'+win+'</g></svg>';
    sc.insertBefore(e,$("layers"));
  }
  var h=Math.min(1439,(S.dayT||0)/DAY*1440)/60,j=0;while(h>=K[j+1][0]&&j<K.length-2)j++;
  var a=K[j],b=K[j+1],k=(h-a[0])/(b[0]-a[0]),night=h<5||h>=21?1:h<7?(7-h)/2:h>=19?(h-19)/2:0;
  e.style.background="linear-gradient("+mix(a[1],b[1],k)+","+mix(a[2],b[2],k)+" 75%)";
  e.style.setProperty("--n",night.toFixed(2));
  var day=h>=6&&h<20,p=day?(h-6)/14:((h+4)%24)/10,o=e.querySelector("i");
  o.style.left=(4+p*84)+"%";o.style.top=(70-Math.sin(Math.PI*p)*52)+"px";o.style.width=o.style.height=day?"30px":"24px";
  o.style.background=day?"#ffd23f":"#eef1ff";o.style.boxShadow=day?"0 0 24px 10px rgba(255,200,60,.55)":"0 0 16px 5px rgba(200,215,255,.45)";
}
tabHooks.push(draw);draw();setInterval(draw,1000);
})();
/* === Гололёд, поломки, праздники, соперники, постоянные клиенты === */
(function(){
var st=document.createElement("style");
st.textContent="#xm>div,body .evcard{background:var(--surface);color:var(--fg);border:2px solid #ffc244;border-radius:22px}#rv{position:absolute;bottom:14px;left:-40px;z-index:4;font-size:30px;transition:left 4s linear;pointer-events:none}";
document.head.appendChild(st);
function ask(title,text,a,b,fa,fb){
  var m=modal("<b>"+title+"</b><p>"+text+"</p><button data-c='0'>"+a+"</button><button data-c='1'>"+b+"</button>");
  m.onclick=function(e){var c=e.target.dataset.c;if(c==null)return;close();(c==="0"?fa:fb)()};
}
var fallAt=Date.now();
function fall(){
  if(S.day<(S.insUntil||0)){fallAt=Date.now();say("🛡️ "+L3("Ты упал, но страховка всё покрыла","Ти впав, але страховка все покрила","You fell, but insurance covered it"));return}
  var lost=[],v=S.cur;fallAt=Date.now();S.energy=Math.max(0,S.energy-5);
  if(v!=="foot"){S.broken=S.broken||{};S.broken[v]=1;S.cur="foot";lost.push(L3("сломан транспорт: ","зламано транспорт: ","vehicle broken: ")+t("v."+v+".n"))}
  var own=CLOTH.filter(function(c){return S.clothes[c.id]}),now=own.filter(function(c){return c.season===season().id});
  if(now.length)own=now;
  if(own.length){var c=own[Math.floor(Math.random()*own.length)],d=rndN(30,55),torn=hurt(c.id,d);
    lost.push(t("c."+c.id)+(torn?L3(": порвано полностью, купите заново",": порвано повністю, купіть знову",": torn apart, buy a new one"):L3(": порвано, износ ",": порвано, знос ",": torn, wear ")+wearOf(c.id)+"%"))}
  save();renderTab();snd("bad");say("💥 "+L3("Ты упал","Ти впав","You fell")+(lost.length?": "+lost.join(", "):"")+" (−5 ⚡)",true,6000);
}
var autoNow=false;
/* заказов на полную энергию: [без прокачки, выносливость 25] */
var ORD={rollers:[180,350],ebike:[215,420],cargo:[215,410],van:[380,1100],drone:[600,1600],foot:[150,320],bike:[215,390],escooter:[215,450],moped:[280,700],car:[350,1000]};
energyCost=function(v){var o=ORD[v.id]||ORD.foot,k=Math.min(1,S.lv.stam/25),n=o[0]+(o[1]-o[0])*k;
  return maxEnergy()/n*(season().id==="summer"?1.4:1)*(v.id==="car"?1:slow(v.id))*(v.id==="bike"?.9:1)*(raining()?.75:1)*Math.max(.4,1+gearSum("en"))*Math.max(.4,1-(window.__pk?window.__pk("en"):0))*(1-.03*vl(v.id))*cityEn()-1e-9};
function restSec(){var r=(maxEnergy()/30)*(season().id==="summer"?0.8:1)*Math.max(0.7,outfit())*(1+0.2*flatLv())*(1+.15*(S.bed||0))*(1+skinB("en"));return Math.max(1,Math.ceil((maxEnergy()*0.35-S.energy)/r))}
window.restText=function(){return L3("Можно тапать через ","Можна тапати через ","Tap again in ")+restSec()+L3(" с"," с"," s")};
window.quietOn=function(){return !!S.quiet};
setInterval(function(){if(S.bat<100&&(S.bat<=0||S.cur!=="escooter"||Date.now()-lastTap>3000)){S.chg=(S.chg||0)+1;if(S.bat>0||S.chg>=30){S.bat=S.bat<=0?100:Math.min(100,S.bat+4);S.chg=0}}
 var z=$("boostLine");if(!z)return;var e=$("perk");if(!e){e=document.createElement("div");e.id="perk";z.parentNode.insertBefore(e,z)}e.textContent=perk()},1000);
function perk(){var p={rollers:L3("Ролики: дёшево, но боятся снега","Ролики: дешево, але бояться снігу","Skates: cheap, but bad in snow"),ebike:L3("Электровелосипед: меньше усталости","Електровелосипед: менше втоми","E-bike: less tiredness"),cargo:L3("Грузовой велосипед: много заказов сразу","Вантажний велосипед: багато замовлень одразу","Cargo bike: many orders at once"),van:L3("Фургон: крупные заказы, много топлива","Фургон: великі замовлення, багато пального","Van: big orders, heavy fuel use"),drone:L3("Дрон: не устаёт в пробках, боится непогоды","Дрон: не зважає на затори, боїться негоди","Drone: skips traffic, hates bad weather"),foot:L3("Пешком: чаевые чаще","Пішки: чайові частіше","On foot: more tips"),bike:L3("Велосипед: без топлива и аренда дешёвая","Велосипед: без пального, дешева оренда","Bike: no fuel, cheap rent"),escooter:L3("Самокат быстрый · заряд ","Самокат швидкий · заряд ","Fast scooter · battery ")+Math.max(0,S.bat==null?100:S.bat)+"%",moped:L3("Мопед: чаевые чаще, мало вязнет в снегу","Мопед: чайові частіше, мало грузне в снігу","Moped: more tips, handles snow"),car:L3("Машина: +3 заказа за рейс, тратит топливо","Машина: +3 замовлення за рейс, витрачає пальне","Car: +3 orders per trip, burns fuel")}[S.cur];
 return p+(slow(S.cur)>1.1?" · ❄️ "+L3("снег замедляет","сніг сповільнює","snow slows you"):"")}
window.homeHTML=function(){var v=VEH.filter(function(v){return v.buy&&S.veh[v.id]!=="own"})[0],g=v?vp(v).buy:0,e=Math.round(S.energy/maxEnergy()*100);
 return '<div class="card hm"><b>'+fmt(S.money)+' $</b><span>⚡ '+e+'%</span><div class="bar energy"><i style="width:'+e+'%"></i></div>'+(v?'<small>'+L3("Цель: купить ","Ціль: купити ","Goal: buy ")+T3g(v.id)+" · "+fmt(Math.min(S.money,g))+" / "+fmt(g)+' $</small><div class="bar"><i style="width:'+Math.min(100,S.money/g*100)+'%"></i></div>':"")+'</div>'};
function T3g(id){return {rollers:L3("ролики","ролики","skates"),ebike:L3("электровелосипед","електровелосипед","an e-bike"),cargo:L3("грузовой велосипед","вантажний велосипед","a cargo bike"),van:L3("фургон","фургон","a van"),drone:L3("дрон","дрон","a drone"),bike:L3("велосипед","велосипед","a bike"),escooter:L3("самокат","самокат","a scooter"),moped:L3("мопед","мопед","a moped"),car:L3("машину","машину","a car")}[id]}
if(screen==="menu")renderScreen();
document.addEventListener("click",function(e){var b=e.target.closest("[data-ord]");if(b){S.pick=+b.dataset.ord;save();renderTab()}});
var coffeeAt=0;
function coffeePrice(){return Math.max(20,Math.round(trip().net*maxEnergy()/energyCost(vehicle())*0.25))}
window.__cityGoal=cityGoal;
function cityGoal(){var id=cid(),c=city();S.cg=S.cg||{};S.cgDone=S.cgDone||{};
  if(S.cgSeen==null||S.cgSeen>S.orders)S.cgSeen=S.orders;
  var add=S.orders-S.cgSeen;S.cgSeen=S.orders;if(!S.cgDone[id])S.cg[id]=(S.cg[id]||0)+add;
  if(!S.cgDone[id]&&S.cg[id]>=50){S.cgDone[id]=1;var r=Math.max(100,Math.round(trip().net*100));S.money+=r;S.total+=r;say("🏅 "+cn(c)+": +"+fmt(r)+" $",false,5000);snd("ach");save()}
  return "🏅 "+cn(c)+": "+(S.cgDone[id]?"✓":(S.cg[id]||0)+" / 50")+" · "+L3("значков ","значків ","badges ")+Object.keys(S.cgDone).length}
/* ---------- Достопримечательности ---------- */
var ART={"talin": "<rect x=\"16\" y=\"32\" width=\"58\" height=\"28\" fill=\"#f3ead8\"/><rect x=\"36\" y=\"20\" width=\"18\" height=\"12\" fill=\"#f3ead8\"/><path d=\"M37 20q0-8 8-12.8q8 4.8 8 12.8z\" fill=\"#3b3f4a\"/><path d=\"M45 7.199999999999999v-4m-2 1.5h4\" fill=\"none\"/><path d=\"M18 32q0-6 6-9.600000000000001q6 3.5999999999999996 6 9.600000000000001z\" fill=\"#3b3f4a\"/><path d=\"M24 22.4v-4m-2 1.5h4\" fill=\"none\"/><path d=\"M60 32q0-6 6-9.600000000000001q6 3.5999999999999996 6 9.600000000000001z\" fill=\"#3b3f4a\"/><path d=\"M66 22.4v-4m-2 1.5h4\" fill=\"none\"/><path d=\"M21 52v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M31 52v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M43 52v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M55 52v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M65 52v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/>", "kyiv": "<rect x=\"14\" y=\"34\" width=\"62\" height=\"26\" fill=\"#f7f4ee\"/><rect x=\"37\" y=\"24\" width=\"16\" height=\"10\" fill=\"#f7f4ee\"/><path d=\"M37 24q0-8 8-12.8q8 4.8 8 12.8z\" fill=\"#f2b51d\"/><path d=\"M45 11.2v-4m-2 1.5h4\" fill=\"none\"/><path d=\"M15 34q0-5 5-8.0q5 3.0 5 8.0z\" fill=\"#3f9e6d\"/><path d=\"M20 26.0v-4m-2 1.5h4\" fill=\"none\"/><path d=\"M27 34q0-5 5-8.0q5 3.0 5 8.0z\" fill=\"#3f9e6d\"/><path d=\"M32 26.0v-4m-2 1.5h4\" fill=\"none\"/><path d=\"M53 34q0-5 5-8.0q5 3.0 5 8.0z\" fill=\"#3f9e6d\"/><path d=\"M58 26.0v-4m-2 1.5h4\" fill=\"none\"/><path d=\"M65 34q0-5 5-8.0q5 3.0 5 8.0z\" fill=\"#3f9e6d\"/><path d=\"M70 26.0v-4m-2 1.5h4\" fill=\"none\"/><path d=\"M18 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M28 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M43 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M58 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M68 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/>", "odesa": "<rect x=\"12\" y=\"34\" width=\"66\" height=\"22\" fill=\"#f0d9a8\"/><rect x=\"6\" y=\"56\" width=\"78\" height=\"4\" fill=\"#b9aa92\"/><path d=\"M26 34q19-30 38 0z\" fill=\"#6f8f86\"/><rect x=\"43\" y=\"8\" width=\"4\" height=\"8\" fill=\"#f2b51d\"/><path d=\"M28 34l17-9 17 9z\" fill=\"#e8c98a\"/><rect x=\"30\" y=\"36\" width=\"3\" height=\"20\" fill=\"#fff6e0\"/><rect x=\"38\" y=\"36\" width=\"3\" height=\"20\" fill=\"#fff6e0\"/><rect x=\"49\" y=\"36\" width=\"3\" height=\"20\" fill=\"#fff6e0\"/><rect x=\"57\" y=\"36\" width=\"3\" height=\"20\" fill=\"#fff6e0\"/><path d=\"M15 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M21 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M43 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M65 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M71 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/>", "waw": "<rect x=\"14\" y=\"44\" width=\"62\" height=\"16\" fill=\"#e3cfa6\"/><rect x=\"32\" y=\"26\" width=\"26\" height=\"34\" fill=\"#eadab5\"/><rect x=\"38\" y=\"14\" width=\"14\" height=\"12\" fill=\"#e3cfa6\"/><path d=\"M41 14l4-12 4 12z\" fill=\"#8c7b62\"/><circle cx=\"45\" cy=\"21\" r=\"3\" fill=\"#fff\"/><path d=\"M18 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M26 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M36 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M43 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M50 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M60 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M68 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M37 38v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M49 38v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/>", "ber": "<rect x=\"8\" y=\"56\" width=\"74\" height=\"4\" fill=\"#b9aa92\"/><rect x=\"12\" y=\"28\" width=\"5\" height=\"28\" fill=\"#e6cfa0\"/><rect x=\"24\" y=\"28\" width=\"5\" height=\"28\" fill=\"#e6cfa0\"/><rect x=\"36\" y=\"28\" width=\"5\" height=\"28\" fill=\"#e6cfa0\"/><rect x=\"49\" y=\"28\" width=\"5\" height=\"28\" fill=\"#e6cfa0\"/><rect x=\"61\" y=\"28\" width=\"5\" height=\"28\" fill=\"#e6cfa0\"/><rect x=\"73\" y=\"28\" width=\"5\" height=\"28\" fill=\"#e6cfa0\"/><rect x=\"9\" y=\"20\" width=\"72\" height=\"8\" fill=\"#d9bd86\"/><rect x=\"32\" y=\"12\" width=\"26\" height=\"8\" fill=\"#e6cfa0\"/><path d=\"M37 12q2-9 8-7q6-2 8 7z\" fill=\"#5d9c86\"/><circle cx=\"45\" cy=\"4\" r=\"2.5\" fill=\"#f2b51d\"/>", "rom": "<path d=\"M8 60V30q18-14 46-12l4 8 12 2v6l12 4v22z\" fill=\"#d9a76a\"/><path d=\"M13 58v-9q2-3 4 0v9z\" fill=\"#5b4a52\"/><path d=\"M22 58v-9q2-3 4 0v9z\" fill=\"#5b4a52\"/><path d=\"M31 58v-9q2-3 4 0v9z\" fill=\"#5b4a52\"/><path d=\"M40 58v-9q2-3 4 0v9z\" fill=\"#5b4a52\"/><path d=\"M49 58v-9q2-3 4 0v9z\" fill=\"#5b4a52\"/><path d=\"M58 58v-9q2-3 4 0v9z\" fill=\"#5b4a52\"/><path d=\"M67 58v-9q2-3 4 0v9z\" fill=\"#5b4a52\"/><path d=\"M75 58v-9q2-3 4 0v9z\" fill=\"#5b4a52\"/><path d=\"M13 43v-7q2-3 4 0v7z\" fill=\"#5b4a52\"/><path d=\"M22 43v-7q2-3 4 0v7z\" fill=\"#5b4a52\"/><path d=\"M31 43v-7q2-3 4 0v7z\" fill=\"#5b4a52\"/><path d=\"M40 43v-7q2-3 4 0v7z\" fill=\"#5b4a52\"/><path d=\"M49 43v-7q2-3 4 0v7z\" fill=\"#5b4a52\"/><path d=\"M58 43v-7q2-3 4 0v7z\" fill=\"#5b4a52\"/><path d=\"M67 43v-7q2-3 4 0v7z\" fill=\"#5b4a52\"/><path d=\"M22 31v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M31 31v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M40 31v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M49 31v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/>", "par": "<path d=\"M20 60Q40 40 43 8h4Q50 40 70 60H58Q45 40 32 60z\" fill=\"#8a6a4f\"/><rect x=\"32\" y=\"42\" width=\"26\" height=\"4\" fill=\"#6d513b\"/><rect x=\"38\" y=\"26\" width=\"14\" height=\"3\" fill=\"#6d513b\"/><path d=\"M45 8V2\" fill=\"none\"/>", "lon": "<rect x=\"6\" y=\"44\" width=\"34\" height=\"16\" fill=\"#d8b878\"/><rect x=\"56\" y=\"44\" width=\"28\" height=\"16\" fill=\"#d8b878\"/><rect x=\"40\" y=\"18\" width=\"16\" height=\"42\" fill=\"#e3c587\"/><path d=\"M38 18l10-16 10 16z\" fill=\"#4d6a63\"/><circle cx=\"48\" cy=\"27\" r=\"6\" fill=\"#fff\"/><path d=\"M48 27v-4m0 4h3\" fill=\"none\"/><path d=\"M10 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M19 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M28 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M46 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M60 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M69 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/>", "ny": "<path d=\"M28 60l4-14h26l4 14z\" fill=\"#c9b99c\"/><path d=\"M36 46l5-24h8l7 24z\" fill=\"#79b9a3\"/><circle cx=\"45\" cy=\"18\" r=\"5\" fill=\"#79b9a3\"/><path d=\"M39 14l-3-5 6 3 1-7 3 6 4-6v7l6-3-4 6\" fill=\"#79b9a3\"/><path d=\"M50 26l11-16\" fill=\"none\"/><path d=\"M58 10q-1-7 4-9q5 4 2 9z\" fill=\"#f2b51d\"/>", "spb": "<rect x=\"8\" y=\"44\" width=\"74\" height=\"16\" fill=\"#f2c65a\"/><rect x=\"34\" y=\"30\" width=\"22\" height=\"30\" fill=\"#f6d378\"/><rect x=\"38\" y=\"22\" width=\"14\" height=\"8\" fill=\"#fff6e0\"/><path d=\"M38 22q7-9 14 0z\" fill=\"#f2b51d\"/><path d=\"M43 16l2-14 2 14z\" fill=\"#f2b51d\"/><path d=\"M45 3h7l-3 3h-4z\" fill=\"#8c6b2b\"/><path d=\"M13 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M23 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M62 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M72 56v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M43 60v-12q2-3 4 0v12z\" fill=\"#5b4a52\"/><path d=\"M37 42v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M49 42v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/>", "msk": "<rect x=\"6\" y=\"46\" width=\"78\" height=\"14\" fill=\"#b5483c\"/><rect x=\"32\" y=\"26\" width=\"26\" height=\"34\" fill=\"#c2543f\"/><rect x=\"37\" y=\"16\" width=\"16\" height=\"10\" fill=\"#f2ead8\"/><path d=\"M37 16l8-12 8 12z\" fill=\"#3f7d5c\"/><path d=\"M45 0l1 3h3l-2 2 1 3-3-2-3 2 1-3-2-2h3z\" fill=\"#e0232e\"/><circle cx=\"45\" cy=\"34\" r=\"5\" fill=\"#fff\"/><path d=\"M10 57v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M20 57v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M66 57v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M76 57v-6q2-3 4 0v6z\" fill=\"#5b4a52\"/><path d=\"M43 60v-12q2-3 4 0v12z\" fill=\"#5b4a52\"/>"},INFO={"talin": [["Собор Александра Невского", "Собор Олександра Невського", "Alexander Nevsky Cathedral"], ["Стоит на холме Тоомпеа, построен в 1894–1900 годах.", "Стоїть на пагорбі Тоомпеа, збудований у 1894–1900 роках.", "It stands on Toompea hill, built in 1894–1900."]], "kyiv": [["Софийский собор", "Софійський собор", "St Sophia Cathedral"], ["Заложен в XI веке, входит в наследие ЮНЕСКО.", "Закладений в XI столітті, входить до спадщини ЮНЕСКО.", "Founded in the 11th century, a UNESCO site."]], "odesa": [["Оперный театр", "Оперний театр", "Opera House"], ["Нынешнее здание открыли в 1887 году.", "Нинішню будівлю відкрили у 1887 році.", "The present building opened in 1887."]], "waw": [["Дворец культуры и науки", "Палац культури і науки", "Palace of Culture and Science"], ["Достроен в 1955 году, высота 237 метров.", "Добудований у 1955 році, висота 237 метрів.", "Completed in 1955, 237 metres tall."]], "ber": [["Бранденбургские ворота", "Бранденбурзькі ворота", "Brandenburg Gate"], ["Построены в 1791 году.", "Збудовані у 1791 році.", "Completed in 1791."]], "rom": [["Колизей", "Колізей", "Colosseum"], ["Открыт в 80 году нашей эры.", "Відкритий у 80 році нашої ери.", "Opened in AD 80."]], "par": [["Эйфелева башня", "Ейфелева вежа", "Eiffel Tower"], ["Построена к Всемирной выставке 1889 года.", "Збудована до Всесвітньої виставки 1889 року.", "Built for the 1889 World’s Fair."]], "lon": [["Биг-Бен", "Біг-Бен", "Big Ben"], ["Биг-Бен — это колокол, а башня носит имя Елизаветы.", "Біг-Бен — це дзвін, а вежа носить ім’я Єлизавети.", "Big Ben is the bell; the tower is Elizabeth Tower."]], "ny": [["Статуя Свободы", "Статуя Свободи", "Statue of Liberty"], ["Подарок Франции, открыта в 1886 году.", "Подарунок Франції, відкрита у 1886 році.", "A gift from France, unveiled in 1886."]], "spb": [["Адмиралтейство", "Адміралтейство", "Admiralty"], ["На шпиле флюгер в виде кораблика.", "На шпилі флюгер у вигляді кораблика.", "A little ship weathervane tops the spire."]], "msk": [["Спасская башня", "Спаська вежа", "Spasskaya Tower"], ["Построена в 1491 году.", "Збудована у 1491 році.", "Built in 1491."]]};
Object.assign(ART,{"prg": "<rect x=\"30\" y=\"20\" width=\"20\" height=\"40\" fill=\"#d9c39a\"/><path d=\"M28 20l12.0-14 12.0 14z\" fill=\"#4a4f63\"/><circle cx=\"40\" cy=\"31\" r=\"7\" fill=\"#2f6fb0\"/><circle cx=\"40\" cy=\"31\" r=\"3\" fill=\"#f2b51d\"/><rect x=\"52\" y=\"36\" width=\"26\" height=\"24\" fill=\"#f1dfc0\"/><path d=\"M50 36l15.0-14 15.0 14z\" fill=\"#b5483c\"/><path d=\"M37 56v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M56 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M68 54v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/>", "vie": "<rect x=\"10\" y=\"38\" width=\"54\" height=\"22\" fill=\"#e6d8bd\"/><path d=\"M10 38l27-18 27 18z\" fill=\"#5d9c86\"/><rect x=\"62\" y=\"24\" width=\"12\" height=\"36\" fill=\"#d9c9a8\"/><path d=\"M62 24l6-22 6 22z\" fill=\"#8c7b62\"/><path d=\"M16 56v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M28 56v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M42 56v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M52 56v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M66 42v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/>", "mad": "<rect x=\"8\" y=\"56\" width=\"74\" height=\"4\" fill=\"#b9aa92\"/><rect x=\"12\" y=\"24\" width=\"66\" height=\"32\" fill=\"#eadab5\"/><rect x=\"32\" y=\"14\" width=\"26\" height=\"10\" fill=\"#e0cc9f\"/><path d=\"M16 56v-16q5-8 10 0v16z\" fill=\"#7fa8c9\"/><path d=\"M29 56v-18q5-8 10 0v18z\" fill=\"#7fa8c9\"/><path d=\"M40 56v-24q5-8 10 0v24z\" fill=\"#7fa8c9\"/><path d=\"M51 56v-18q5-8 10 0v18z\" fill=\"#7fa8c9\"/><path d=\"M64 56v-16q5-8 10 0v16z\" fill=\"#7fa8c9\"/>", "ank": "<rect x=\"6\" y=\"50\" width=\"78\" height=\"10\" fill=\"#c9b99c\"/><rect x=\"16\" y=\"24\" width=\"58\" height=\"26\" fill=\"#e8d3a6\"/><rect x=\"14\" y=\"18\" width=\"62\" height=\"7\" fill=\"#d9bd86\"/><rect x=\"20\" y=\"26\" width=\"4\" height=\"24\" fill=\"#fff1d0\"/><rect x=\"29\" y=\"26\" width=\"4\" height=\"24\" fill=\"#fff1d0\"/><rect x=\"38\" y=\"26\" width=\"4\" height=\"24\" fill=\"#fff1d0\"/><rect x=\"47\" y=\"26\" width=\"4\" height=\"24\" fill=\"#fff1d0\"/><rect x=\"56\" y=\"26\" width=\"4\" height=\"24\" fill=\"#fff1d0\"/><rect x=\"65\" y=\"26\" width=\"4\" height=\"24\" fill=\"#fff1d0\"/><path d=\"M45 2v16\" fill=\"none\"/><rect x=\"45\" y=\"3\" width=\"10\" height=\"6\" fill=\"#d5232f\"/>", "cai": "<circle cx=\"72\" cy=\"14\" r=\"7\" fill=\"#f2b51d\"/><path d=\"M4 60L30 16l26 44z\" fill=\"#d9a85c\"/><path d=\"M30 16l26 44H38z\" fill=\"#b9853f\"/><path d=\"M42 60l22-32 22 32z\" fill=\"#e6bb72\"/><path d=\"M64 28l22 32H70z\" fill=\"#c4934c\"/>", "was": "<rect x=\"8\" y=\"42\" width=\"74\" height=\"18\" fill=\"#f4f1ea\"/><rect x=\"32\" y=\"30\" width=\"26\" height=\"12\" fill=\"#e8e3d8\"/><path d=\"M33 30q12-28 24 0z\" fill=\"#f4f1ea\"/><rect x=\"43\" y=\"8\" width=\"4\" height=\"8\" fill=\"#8c8578\"/><path d=\"M13 58v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M23 58v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M34 58v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M43 58v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M52 58v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M63 58v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/><path d=\"M73 58v-10q2-3 4 0v10z\" fill=\"#5b4a52\"/>", "pek": "<rect x=\"14\" y=\"52\" width=\"62\" height=\"8\" fill=\"#e9e4da\"/><rect x=\"24\" y=\"40\" width=\"42\" height=\"12\" fill=\"#b5483c\"/><path d=\"M16 40q29-8 58 0l-8-8H24z\" fill=\"#2f5f9e\"/><path d=\"M24 30q21-7 42 0l-8-8H32z\" fill=\"#2f5f9e\"/><path d=\"M32 20q13-6 26 0L45 8z\" fill=\"#2f5f9e\"/><circle cx=\"45\" cy=\"7\" r=\"3\" fill=\"#f2b51d\"/><path d=\"M30 52v-8q2-3 4 0v8z\" fill=\"#5b4a52\"/><path d=\"M43 52v-8q2-3 4 0v8z\" fill=\"#5b4a52\"/><path d=\"M56 52v-8q2-3 4 0v8z\" fill=\"#5b4a52\"/>", "sel": "<path d=\"M4 60q41-34 82 0z\" fill=\"#5fae6b\"/><rect x=\"42\" y=\"18\" width=\"6\" height=\"28\" fill=\"#e9e4da\"/><rect x=\"36\" y=\"14\" width=\"18\" height=\"9\" fill=\"#7fa8c9\"/><rect x=\"39\" y=\"9\" width=\"12\" height=\"5\" fill=\"#e9e4da\"/><path d=\"M45 9V1\" fill=\"none\"/>", "tok": "<path d=\"M22 60L43 8h4l21 52H58L45 34 32 60z\" fill=\"#e8532f\"/><rect x=\"33\" y=\"36\" width=\"24\" height=\"5\" fill=\"#fff\"/><rect x=\"38\" y=\"22\" width=\"14\" height=\"4\" fill=\"#fff\"/><path d=\"M45 8V1\" fill=\"none\"/>", "bsb": "<rect x=\"6\" y=\"50\" width=\"78\" height=\"10\" fill=\"#d8d4cb\"/><rect x=\"38\" y=\"8\" width=\"6\" height=\"42\" fill=\"#f4f1ea\"/><rect x=\"47\" y=\"8\" width=\"6\" height=\"42\" fill=\"#f4f1ea\"/><rect x=\"44\" y=\"28\" width=\"3\" height=\"4\" fill=\"#f4f1ea\"/><path d=\"M10 50q11-18 22 0z\" fill=\"#fff\"/><path d=\"M58 36q13 24 26 0z\" fill=\"#fff\"/>"});Object.assign(INFO,{"prg": [["Пражские куранты", "Празький орлой", "Prague Astronomical Clock"], ["Идут с 1410 года.", "Йдуть з 1410 року.", "Running since 1410."]], "vie": [["Собор Святого Стефана", "Собор Святого Стефана", "St Stephen’s Cathedral"], ["Южная башня высотой около 136 метров.", "Південна вежа близько 136 метрів.", "The south tower is about 136 m tall."]], "mad": [["Ворота Алькала", "Ворота Алькала", "Puerta de Alcalá"], ["Открыты в 1778 году.", "Відкриті у 1778 році.", "Opened in 1778."]], "ank": [["Аныткабир", "Аниткабір", "Anıtkabir"], ["Мавзолей Ататюрка, достроен в 1953 году.", "Мавзолей Ататюрка, добудований у 1953 році.", "Atatürk’s mausoleum, completed in 1953."]], "cai": [["Пирамиды Гизы", "Піраміди Гізи", "Pyramids of Giza"], ["Им около 4500 лет.", "Їм близько 4500 років.", "About 4,500 years old."]], "was": [["Капитолий", "Капітолій", "US Capitol"], ["Первый камень заложили в 1793 году.", "Перший камінь заклали у 1793 році.", "Its cornerstone was laid in 1793."]], "pek": [["Храм Неба", "Храм Неба", "Temple of Heaven"], ["Построен в 1420 году.", "Збудований у 1420 році.", "Completed in 1420."]], "sel": [["Башня N Сеул", "Вежа N Сеул", "N Seoul Tower"], ["Стоит на горе Намсан.", "Стоїть на горі Намсан.", "It stands on Namsan mountain."]], "tok": [["Токийская башня", "Токійська вежа", "Tokyo Tower"], ["Открыта в 1958 году, высота 333 метра.", "Відкрита у 1958 році, висота 333 метри.", "Opened in 1958, 333 m tall."]], "bsb": [["Национальный конгресс", "Національний конгрес", "National Congress"], ["Проект Оскара Нимейера, открыт в 1960 году.", "Проєкт Оскара Німеєра, відкритий у 1960 році.", "Designed by Oscar Niemeyer, opened in 1960."]]});
ART.ast='<rect x="14" y="56" width="62" height="4" fill="#b9aa92"/><path d="M37 56l5-34h6l5 34z" fill="#f4f1ea"/><path d="M36 24q9-8 18 0" fill="none"/><circle cx="45" cy="14" r="10" fill="#f2b51d"/>';
INFO.ast=[["Монумент Байтерек","Монумент Байтерек","Baiterek Tower"],["Открыт в 2002 году, символ Астаны.","Відкритий у 2002 році, символ Астани.","Opened in 2002, a symbol of Astana."]];
function lmShow(){var id=cid(),n=INFO[id];if(!n||$("lmk"))return;S.pc=S.pc||{};var add="";
  if(!S.pc[id]){var r=r10(netNow()*20,10);S.pc[id]=1;S.money+=r;S.total+=r;save();snd("ach");add="<p><b>📮 "+L3("Новая открытка! +","Нова листівка! +","New postcard! +")+fmt(r)+"</b></p>"}
  var w=card("lmk",'<h3>'+L3.apply(0,n[0])+'</h3><svg viewBox="0 0 90 62" width="100%" stroke="#4a3b35" stroke-width=".8">'+ART[id]+'</svg><p>'+L3.apply(0,n[1])+'</p>'+add+'<p>'+L3("Открытки","Листівки","Postcards")+': '+Object.keys(S.pc).length+' / '+Object.keys(ART).length+'</p><div class="alb">'+Object.keys(ART).map(function(k){return S.pc[k]?'<figure><svg viewBox="0 0 90 62" stroke="#4a3b35" stroke-width=".8">'+ART[k]+'</svg><figcaption>'+L3.apply(0,INFO[k][0])+'</figcaption></figure>':'<figure class="no"><span>?</span></figure>'}).join("")+'</div><button type="button" class="b main">OK</button>');
  w.querySelector("button").onclick=function(){w.remove()}}
function lmButton(sc){var box=document.getElementById("sideB");if(!box)return;var b=$("lmBtn");if(b&&b.parentNode===box)return;if(b)b.remove();
  b=document.createElement("button");b.type="button";b.id="lmBtn";b.textContent="📷";b.setAttribute("aria-label","Достопримечательность");
  b.onclick=function(e){e.stopPropagation();lmShow()};box.appendChild(b)}
window.__ART=ART;var sightOn=true;
window.__sight=function(){if(!sightOn||!ART[cid()])return null;
  var g='';[30,75,315,360].forEach(function(x){g+='<rect x="'+(x-2)+'" y="62" width="4" height="18" fill="#8a6a4f"/><circle cx="'+x+'" cy="58" r="12" fill="#5fae6b"/><path class="cap" d="M'+(x-11)+' 54q2-9 11-9t11 9q-4-3-7 0q-4-3-8 0q-3-3-7 0z" fill="#fff"/>'});
  g+='<ellipse cx="95" cy="75" rx="18" ry="5" fill="#8fc7e8"/><path d="M95 74V60m0 0q-10 0-12 12m12-12q10 0 12 12" fill="none" stroke="#cdeeff" stroke-width="2"/><path d="M270 70h26M272 70v9m22-9v9" stroke="#8a6a4f" stroke-width="3"/><path d="M112 77q4-6 8 0zM252 77q4-6 8 0zM262 78q3-5 7 0z" fill="#aab3c2"/>';
  g+='<rect x="100" y="76" width="200" height="4" fill="#cfc6b4"/><g data-c="'+cid()+'" transform="translate(132,0) scale(1.45,1.27)" stroke="#4a3b35" stroke-width=".8" stroke-linejoin="round">'+ART[cid()]+'</g>';return g};
function landmark(){var sc=$("scene");if(!sc||!ART[cid()])return;lmButton(sc);
  var l=sc.querySelector(".layers");if(!l||!sightOn||l.classList.contains("out"))return;
  var n=window.__atSight&&$("locName"),name=L3.apply(0,INFO[cid()][0]);if(n&&n.textContent!==name)n.textContent=name}
var vip={next:Date.now()+120000,offer:0,end:0,start:0};
function special(box){var v=$("vip"),now=Date.now();
  if(!v||v.parentNode!==box){if(v)v.remove();v=document.createElement("button");v.type="button";v.id="vip";v.className="b main";box.appendChild(v);
    v.onclick=function(){if(!vip.offer)return;vip.offer=0;vip.start=S.orders;vip.end=Date.now()+45000;special(box)}}
  if(!vip.end&&!vip.offer&&now>vip.next&&!S.exh&&S.orders>=50)vip.offer=now+30000;
  if(vip.offer&&now>vip.offer){vip.offer=0;vip.next=now+240000}
  if(vip.end){var done=S.orders-vip.start;
    if(done>=30){var r=Math.max(200,Math.round(trip().net*150));S.money+=r;S.total+=r;vip.end=0;vip.next=now+300000;say("⭐ VIP: +"+fmt(r)+" $",false,5000);snd("ach");save()}
    else if(now>vip.end){vip.end=0;vip.next=now+240000;say("⭐ "+L3("VIP-клиент не дождался","VIP-клієнт не дочекався","The VIP gave up"),true)}}
  v.hidden=!vip.offer&&!vip.end;v.disabled=!!vip.end;
  var x=vip.end?"⭐ "+(S.orders-vip.start)+" / 30 · "+Math.max(0,Math.ceil((vip.end-now)/1000))+L3(" с"," с"," s"):"⭐ "+L3("Особый заказ: 30 за 45 с. Взять","Особливе замовлення: 30 за 45 с. Взяти","Special order: 30 in 45 s. Accept");if(v.textContent!==x)v.textContent=x}
function helper(){landmark();var bar=document.querySelector(".bar.energy");if(!bar)return;var box=bar.parentNode,d=$("helper");
  if(!d||d.parentNode!==box){if(d)d.remove();d=document.createElement("div");d.id="helper";d.innerHTML='<div class="muted"></div><button type="button" class="b plain"></button>';box.appendChild(d);
    d.lastChild.onclick=function(){var c=coffeePrice();if(!S.exh||S.money<c||Date.now()-coffeeAt<120000)return;coffeeAt=Date.now();S.money-=c;S.energy=Math.min(maxEnergy(),S.energy+maxEnergy()*0.5);S.exh=false;save();snd("buy");update();helper()}}
  special(box);cityGoal();var g=goalText(),b=d.querySelector("button"),c=coffeePrice();if(d.firstChild.textContent!==g)d.firstChild.textContent=g;
  if(!S.exh)delete S.cof;else if(S.cof===undefined){S.cof=Math.random()<0.4;save()}b.hidden=!S.exh||!S.cof||Date.now()-coffeeAt<120000;b.disabled=S.money<c;var x="☕ "+L3("Кофе: +50% сил за ","Кава: +50% сил за ","Coffee: +50% energy for ")+fmt(c)+" $";if(b.textContent!==x)b.textContent=x}
setInterval(helper,500);
/* окна по очереди: приветствие, обучение, остальное */
var qs=document.createElement("style");qs.textContent=".queued{display:none!important}#helper>.muted{white-space:pre-line}";document.head.appendChild(qs);
setInterval(function(){var l=[].slice.call(document.querySelectorAll(".modal,#tut")).filter(function(m){return !m.hidden&&(m.classList.contains("queued")||getComputedStyle(m).display!=="none")});
  var first=$("hello")||$("tut")||l[0];l.forEach(function(m){m.classList.toggle("queued",m!==first)})},200);
var dtw=doTrip;doTrip=function(mult,x,y,isAuto){
  autoNow=!!isAuto;var r;try{r=dtw.apply(this,arguments)}finally{autoNow=false}if(r===false)return r;
  var bad=badWx();
  CLOTH.forEach(function(c){if(c.season===season().id&&S.clothes[c.id]&&hurt(c.id,bad?0.15:0.05))say("🧥 "+t("c."+c.id)+L3(": износилось, купите заново",": зносилося, купіть знову",": worn out, buy a new one"),true)});
  if(!isAuto&&bad&&S.orders>=30&&Date.now()-fallAt>180000&&Math.random()<0.01)fall();
  return r;
};
function goalUp(){
  var m=document.querySelector(".head .mid");if(!m)return;var g=$("nextGoal");
  if(!g){g=document.createElement("div");g.id="nextGoal";g.innerHTML="<small></small><i><u></u></i>";var d=$("donB");m.insertBefore(g,d)}
  var L=[[20,L3("заданий","завдань","quests")],[50,L3("маршрута","маршруту","route")],[100,L3("города","міста","city")],[300,L3("службы","служби","service")]],i=0,prev=0;
  while(i<L.length&&S.orders>=L[i][0]){prev=L[i][0];i++}
  var need,name;if(i<L.length){need=L[i][0];name=L[i][1]}else{var n=lvl();prev=n?LVLS[n-1]:0;need=LVLS[n];name=L3("уровня ","рівня ","level ")+(n+2)}
  if(!need){g.hidden=true;return}
  g.firstChild.textContent=L3("Ещё ","Ще ","")+fmt(need-S.orders)+L3(" 📦 до "," 📦 до "," 📦 to ")+name;
  g.querySelector("u").style.width=Math.max(0,Math.min(100,(S.orders-prev)/(need-prev)*100))+"%";
}
function shop(){
  if(S.tab!=="wear"||$("careBox"))return;
  var d=document.createElement("div");d.id="careBox";d.className="card";d.style.marginBottom="12px";
  var ins=r10(netNow()*30,10),kit=r10(netNow()*8,10),on=S.day<(S.insUntil||0);
  d.innerHTML="<h3>🛡️ "+L3("Страховка и аптечка","Страховка й аптечка","Insurance and first aid")+"</h3><p>"+(on?L3("Страховка действует ещё, дней: ","Страховка діє ще, днів: ","Insurance days left: ")+(S.insUntil-S.day):L3("Страховка на 7 дней: падения без урона.","Страховка на 7 днів: падіння без шкоди.","7-day insurance: falls do no damage."))+'</p><div class="btns"><button type="button" class="b main">'+L3("Страховка ","Страховка ","Insurance ")+fmt(ins)+' $</button><button type="button" class="b plain">'+L3("Аптечка (энергия) ","Аптечка (енергія) ","First aid (energy) ")+fmt(kit)+" $</button></div>";
  var b=d.querySelectorAll("button");b[0].disabled=on||S.money<ins;b[1].disabled=S.money<kit||S.energy>=maxEnergy();
  b[0].onclick=function(){if(S.money<ins)return;S.money-=ins;S.insUntil=S.day+7;save();snd("buy");renderTab()};
  b[1].onclick=function(){if(S.money<kit)return;S.money-=kit;S.energy=maxEnergy();S.exh=false;save();snd("buy");renderTab()};
  $("view").prepend(d);
}
function gift(open){
  if($("xm")||$("hello")||$("tut"))return;
  var now=new Date(),day=Math.floor((now.getTime()-now.getTimezoneOffset()*6e4)/864e5),g=S.gift||{d:0,n:0};
  if(g.d===day){window.__giftReady=false;return}
  window.__gift=function(){gift(true)};
  if(open!==true){window.__giftReady=true;return}
  window.__giftReady=false;
  var n=g.d===day-1?g.n%7+1:1,sum=r10(netNow()*5*n,10),extra="";
  S.gift={d:day,n:n};S.money+=sum;S.total+=sum;
  if(n===7){var free=Object.keys(SKN).filter(function(k){return k!=="default"&&!SKN[k].sn&&!(S.skins&&S.skins[k])});
    if(free.length){S.skins=S.skins||{};S.skins[free[0]]=true;extra="<p>🎁 "+L3("Редкий образ курьера открыт!","Рідкісний образ кур'єра відкрито!","Rare courier skin unlocked!")+"</p>"}else{S.money+=sum*3;S.total+=sum*3;extra="<p>🎁 "+L3("Бонус x4!","Бонус x4!","Bonus x4!")+"</p>"}}
  save();
  var cells="";for(var i=1;i<=7;i++)cells+=(i<=n?"✅":i===7?"🎁":"▫️");
  say("📅 "+L3("Подарок за вход, день ","Подарунок за вхід, день ","Login gift, day ")+n+"/7: +"+fmt(sum)+" $",false,3500);
}
(function(){
  var m=document.querySelector(".head .mid");if(!m)return;
  var q=document.createElement("button");q.type="button";q.id="quietB";
  function label(){q.textContent=S.quiet?"🔕":"🔔";q.setAttribute("aria-label",S.quiet?"Тишина включена":"Включить тишину")}
  q.onclick=function(){
    S.quiet=!S.quiet;say(S.quiet?"🔕 "+L3("Тишина включена","Тишу ввімкнено","Quiet mode on"):"🔔 "+L3("Тишина выключена","Тишу вимкнено","Quiet mode off"));
    if(S.quiet){S.was=[S.sound,S.music];S.sound=false;S.music=false;musicStop()}else if(S.was){S.sound=S.was[0];S.music=S.was[1];musicStart()}
    save();label();
  };
  label();m.appendChild(q);
  var c=document.createElement("style");c.textContent=".head .mid{display:flex!important;flex-wrap:wrap;justify-content:center;align-content:flex-start;column-gap:6px}.head .mid>*{flex:0 0 100%}.head .mid>#donB,.head .mid>#quietB{flex:0 0 auto!important;order:2;margin:6px 0 0;font-size:12px}#nextGoal{order:1;max-width:210px;margin:2px auto 0}.head{height:auto!important}#nextGoal small{display:block;font-weight:700;font-size:12px}#nextGoal i{display:block;height:7px;border-radius:9px;background:#0002;overflow:hidden}#nextGoal u{display:block;height:100%;background:#00735d}#quietB{display:block;margin:6px auto 0;min-height:30px;padding:0 12px;border:0;border-radius:99px;background:#fff;color:#1c1c1a}";document.head.appendChild(c);
})();
tabHooks.push(shop);shop();setInterval(goalUp,500);goalUp();setInterval(gift,3000);
window.gfxCard=function(){
  var g=S.gfx||"high";
  function b(k,n){return '<button type="button" class="b '+(g===k?"main":"plain")+'" data-gfx="'+k+'" aria-pressed="'+(g===k)+'">'+n+'</button>'}
  return '<div class="card"><h3>'+L3("Графика","Графіка","Graphics")+'</h3><div class="cols3">'+b("low",L3("Стабильная","Стабільна","Stable"))+b("mid",L3("Средняя","Середня","Medium"))+b("high",L3("Высокая","Висока","High"))+'</div><p>'+L3("Если телефон тормозит, выбери «Стабильная».","Якщо телефон гальмує, обери «Стабільна».","If your phone lags, choose Stable.")+'</p></div>';
}
document.addEventListener("click",function(e){
  var el=e.target.closest&&e.target.closest("button[data-gfx]");if(!el)return;
  S.gfx=el.getAttribute("data-gfx");document.body.setAttribute("data-gfx",S.gfx);save();renderScreen();
});
document.body.setAttribute("data-gfx",S.gfx||"high");
function ice(){
  ask(L3("⚠️ Гололёд!","⚠️ Ожеледиця!","⚠️ Black ice!"),L3("Можно упасть: сломать транспорт и порвать одежду. Риск 30%.","Можна впасти: зламати транспорт і порвати одяг. Ризик 30%.","You might fall, break your vehicle and tear your clothes. Risk 30%."),L3("Переждать","Перечекати","Wait it out"),L3("Рискнуть","Ризикнути","Risk it"),
    function(){say(L3("Переждал. Целее будешь","Перечекав. Ціліший будеш","Waited it out. Safer that way"))},
    function(){if(Math.random()<.3)fall();else pay(30)});
}
function newyear(){ask(L3("🎄 Новогодний заказ","🎄 Новорічне замовлення","🎄 New Year order"),L3("Подарки нужно успеть развезти!","Подарунки треба встигнути розвезти!","The presents must arrive in time!"),L3("Взять (−3 ⚡)","Взяти (−3 ⚡)","Take (−3 ⚡)"),L3("Отказаться","Відмовитися","Decline"),function(){if(S.energy<3)return say(L3("Мало энергии","Мало енергії","Low energy"),true);S.energy-=3;pay(25)},function(){})}
function rival(){
  var sc=$("scene");if(sc){var r=document.createElement("div");r.id="rv";r.textContent="🚴";r.style.transform="scaleX(-1)";sc.appendChild(r);setTimeout(function(){r.style.left="110%"},50);setTimeout(function(){r.remove()},4500)}
  var bet=Math.min(S.money,r10(netNow()*10,10));
  ask(L3("🏁 Курьер Макс предлагает гонку","🏁 Кур'єр Макс пропонує перегони","🏁 Courier Max wants to race"),L3("Ставка ","Ставка ","Bet ")+fmt(bet)+" $",L3("Обогнать","Обігнати","Race"),L3("Не сейчас","Не зараз","Not now"),function(){
    if(Math.random()<(S.cur==="foot"?.4:.6)){S.money+=bet;S.total+=bet;say(L3("🏆 Обогнал! +","🏆 Обігнав! +","🏆 You won! +")+fmt(bet)+" $")}else{S.money=Math.max(0,S.money-bet);say(L3("Макс оказался быстрее","Макс виявився швидшим","Max was faster"),true)}
    save();
  },function(){});
}
var REG=[["👵 Тётя Галя","ждёт свой борщ и спрашивает, не замёрз ли ты","👵 Тітка Галя","чекає на свій борщ і питає, чи ти не змерз","👵 Aunt Halia","is waiting for her borscht and asks if you are cold"],["👨‍💻 Программист Дима","заказал пиццу в три часа дня и ещё не проснулся","👨‍💻 Програміст Діма","замовив піцу о третій дня і ще не прокинувся","👨‍💻 Dima the programmer","ordered pizza at 3 pm and is still not awake"],["🐈 Кошатница Вера","просит корм, пока кот не начал переговоры","🐈 Котолюбка Віра","просить корм, поки кіт не почав переговори","🐈 Vera the cat lady","needs cat food before the cat starts negotiating"]];
function regular(){
  var i=Math.floor(Math.random()*REG.length);S.reg=S.reg||[0,0,0];
  ask(L3(REG[i][0],REG[i][2],REG[i][4])+" · "+L3("дружба","дружба","friendship")+" "+S.reg[i],L3(REG[i][1],REG[i][3],REG[i][5]),L3("Доставить","Доставити","Deliver"),L3("Занят","Зайнятий","Busy"),function(){S.reg[i]=Math.min(10,S.reg[i]+1);pay(8+3*S.reg[i])},function(){});
}
function tick(){
  if(S.quiet||$("xm")||$("xPlay")||document.hidden||document.body.classList.contains("inscreen")||S.orders<15||!tapping())return;
  var l=[regular];
  if(season().id==="winter")l.push(ice,ice,newyear);
  l[Math.floor(Math.random()*l.length)]();
}
function broken(){
  S.broken=S.broken||{};
  if(S.broken[S.cur]){S.cur="foot";save();say(L3("Транспорт сломан, нужен ремонт","Транспорт зламаний, потрібен ремонт","Your vehicle is broken and needs repair"),true);renderTab()}
  if(S.tab!=="veh")return;
  VEH.forEach(function(v){
    var card=document.querySelector("#view .v-"+v.id);if(!card||!S.broken[v.id]||card.querySelector(".fix"))return;
    var cost=Math.round(v.buy*.05),b=document.createElement("button");b.type="button";b.className="b fix";b.style.minHeight="48px";
    b.textContent=L3("🔧 Сломан. Починить за ","🔧 Зламаний. Полагодити за ","🔧 Broken. Fix for ")+fmt(cost)+" $";
    b.onclick=function(){if(S.money<cost)return say(L3("Не хватает денег","Бракує грошей","Not enough money"),true);S.money-=cost;delete S.broken[v.id];save();snd("buy");renderTab()};
    card.insertBefore(b,card.children[1]);
  });
}
tabHooks.push(broken);setInterval(broken,1000);var tkA=0;setInterval(function(){if(tapping()&&++tkA>=300&&calmEv()){tkA=0;lastEv=Date.now();tick()}},1000);
})();
gate();setInterval(gate,1000);
})();

(function(){
var m=document.querySelector(".head .mid");
if(m){m.setAttribute("role","button");m.tabIndex=0;var f=function(){document.body.classList.toggle("hmore")};m.addEventListener("click",function(e){if(!e.target.closest("button"))f()});m.onkeydown=function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();f()}}}
function tick(){
  var box=document.getElementById("sideB");
  if(box){
    var b=document.getElementById("dotsB");
    if(!b){b=document.createElement("button");b.id="dotsB";b.type="button";b.textContent="⋯";b.onclick=function(e){e.stopPropagation();
      var q=!!S.quiet,N={helpB:["📖","#5b8def","Как играть","Як грати","How to play","Правила и советы","Правила та поради","Rules and tips"],
        quietB:[q?"🔕":"🔔","#8a63d2","Тихий режим","Тихий режим","Quiet mode",q?"Включён":"Выключен",q?"Увімкнено":"Вимкнено",q?"On":"Off"],
        donB:["🎁","#e8624a","Поддержать","Підтримати","Support","Помочь игре","Допомогти грі","Help the game"],
        lmBtn:["📷","#0f9d6e","Памятка","Пам’ятка","Landmark","Место в городе","Місце в місті","City sight"],
        padB:["🎮","#d99a00","Поиграть","Пограти","Play","Игра в комнате","Гра в кімнаті","Room game"]};
      var w=document.createElement("div");w.id="moreM";w.className="modal";w.innerHTML='<div class="sheet" role="dialog" aria-modal="true"><h3>'+L3("Меню курьера","Меню кур’єра","Courier menu")+'</h3><button type="button" class="x" aria-label="close">✕</button><div class="tiles"></div></div>';
      var tiles=w.querySelector(".tiles");w.querySelector(".x").onclick=function(){w.remove()};
      [].slice.call(box.children).forEach(function(c){var n=N[c.id];if(!n)return;var t=document.createElement("button");t.type="button";t.className="tile";t.style.setProperty("--c",n[1]);
        t.innerHTML='<i>'+n[0]+'</i><b>'+L3(n[2],n[3],n[4])+'</b><small>'+L3(n[5],n[6],n[7])+'</small>';t.onclick=function(){w.remove();c.click()};tiles.appendChild(t)});
      if(window.__giftReady){var gt=document.createElement("button");gt.type="button";gt.className="tile gift";gt.style.setProperty("--c","#f0a500");gt.innerHTML='<i>📅</i><b>'+L3("Подарок дня","Подарунок дня","Daily gift")+'</b><small>'+L3("Можно забрать","Можна забрати","Ready to claim")+'</small>';gt.onclick=function(){w.remove();window.__gift()};tiles.prepend(gt)}
      var tx=document.createElement("button");tx.type="button";tx.className="tile";tx.style.setProperty("--c","#c0392b");tx.innerHTML='<i>🧾</i><b>'+L3("Налоги","Податки","Taxes")+'</b><small>'+L3("За что списано","За що списано","What was charged")+'</small>';tx.onclick=function(){w.remove();taxWin()};tiles.appendChild(tx);
      var md=document.createElement("button");md.type="button";md.className="tile";md.style.setProperty("--c","#00a082");md.innerHTML='<i>📋</i><b>'+L3("Мои дела","Мої справи","My tasks")+'</b><small>'+L3("Цели и задания","Цілі та завдання","Goals and tasks")+'</small>';md.onclick=function(){w.remove();window.myWin()};tiles.appendChild(md);
      w.onclick=function(ev){if(ev.target===w)w.remove()};document.body.appendChild(w)};box.appendChild(b)}
    b.setAttribute("aria-label",L3("Ещё","Ще","More"));b.classList.toggle("dot",!!window.__giftReady);
    var d=document.getElementById("donB");if(d)d.setAttribute("aria-label",L3("Поддержать","Підтримати","Support"));
    var r=document.getElementById("roomPlay"),p=document.getElementById("padB");
    if(r&&!p){p=document.createElement("button");p.id="padB";p.type="button";p.className="b plain";p.textContent="🎮";p.onclick=function(){var x=document.getElementById("roomPlay");if(x)x.click()};box.appendChild(p)}
    if(!r&&p)p.remove();
  }
  document.querySelectorAll("button[data-cost]").forEach(function(el){
    var n=Math.ceil(el.getAttribute("data-cost")-S.money),h=el.querySelector(".need");
    if(n>0){var t=L3("Ещё ","Ще ","Need ")+fmt(n)+" $";if(!h){h=document.createElement("small");h.className="need";el.appendChild(h)}if(h.textContent!==t)h.textContent=t}
    else if(h)h.remove();
  });
}
setInterval(tick,400);tick();
})();
/* === Уровень и число заказов в шапке === */
(function(){
function up(){var e=$("rseason");if(!e)return;e.setAttribute("data-lv",L3("Ур. ","Рів. ","Lv. ")+(lvl()+1)+"\n📦 "+fmt(S.orders))}
up();setInterval(up,500);
})();
/* === Проблемы у двери и оценки клиента === */
(function(){
var last=0,at=Date.now(),prev=-1,count=0;
document.addEventListener("change",function(e){if(e.target.id==="adultChk"){S.adult=e.target.checked;save()}});
/* [сообщение, сообщение с матом] */
var M=[
[["Ты где?! Клиент уже пишет нам!","Ти де?! Клієнт уже пише нам!","Where are you?! The client is messaging us!"],"Ты где, блядь?! Клиент уже всю поддержку заебал!"],
[["Заказ горит, а ты катаешься?","Замовлення горить, а ти катаєшся?","The order is late and you're cruising?"],"Заказ горит нахуй, а ты катаешься?!"],
[["На тебя жалоба: говорят, нюхал чужую пиццу.","На тебе скарга: кажуть, нюхав чужу піцу.","Complaint: they say you sniffed the pizza."],"Какого хуя на тебя жалоба, что ты пиццу нюхал?!"],
[["Второй час пик, не расслабляйся!","Друга година пік, не розслабляйся!","Rush hour again, don't slack!"],"Хули расселся? Заказы сами себя не развезут!"]];
function dispatch(){
  var m=M[Math.floor(Math.random()*M.length)],v=Math.max(1,Math.round(netNow()*3));
  function reply(ok){return function(){
    var good=Math.random()<ok;
    if(good){S.money+=v;S.total+=v}else{S.money-=Math.min(S.money,v)}
    say(good?"📟 "+T(["Ладно, держи бонус","Гаразд, тримай бонус","Fine, here's a bonus"])+" +"+fmt(v)+" $":"📟 "+T(["Штраф за разговорчики","Штраф за балачки","Fined for backchat"])+" −"+fmt(v)+" $",!good,3500);
    snd(good?"tip":"bad");save();
  }}
  showModal({kind:"bonus",quiet:true,title:"📟 "+T(["Диспетчер","Диспетчер","Dispatcher"]),desc:S.adult&&S.lang==="ru"?m[1]:T(m[0]),
    opts:[{l:T(["Уже лечу!","Уже лечу!","On my way!"]),s:T(["скорее всего, бонус","швидше за все, бонус","probably a bonus"]),fn:reply(.8)},
          {l:T(["Сам вези, раз такой умный","Сам вези, як такий розумний","Deliver it yourself then"]),s:T(["риск штрафа","ризик штрафу","risk of a fine"]),fn:reply(.3)}]});
}
function T(a){return L3(a[0],a[1],a[2])}
/* [что случилось, варианты: [кнопка, подсказка, шанс успеха, звёзды при успехе, при неудаче]] */
var D=[
[["Домофон не работает, клиент не берёт трубку.","Домофон не працює, клієнт не бере слухавку.","The intercom is dead and the client won't pick up."],
 [[["Подождать","Почекати","Wait"],.85,5,3],[["Оставить у двери","Залишити біля дверей","Leave at the door"],.45,4,1]]],
[["Лифт сломан, а заказ на 9-й этаж.","Ліфт зламаний, а замовлення на 9-й поверх.","The lift is broken and it's the 9th floor."],
 [[["Бежать пешком","Бігти пішки","Run up"],.8,5,3],[["Позвать вниз","Покликати вниз","Ask them down"],.35,4,2]]],
[["За дверью лает огромная собака.","За дверима гавкає величезний пес.","A huge dog is barking behind the door."],
 [[["Ждать хозяина","Чекати господаря","Wait for the owner"],.8,5,3],[["Сунуть пакет в щель","Просунути пакет у щілину","Squeeze the bag in"],.4,4,1]]],
[["Пакет помялся по дороге.","Пакет пом'явся в дорозі.","The bag got crushed on the way."],
 [[["Честно извиниться","Чесно вибачитися","Apologise"],.75,4,2],[["Сделать вид, что так и было","Зробити вигляд, що так і було","Act like it was always so"],.3,5,1]]]];
function done(c,w){
  var ok=Math.random()<c[1],n=ok?c[2]:c[3];
  addRate([-.12,-.08,-.03,.03,.07][n-1]);
  var tip=n>=4?Math.max(1,Math.round(netNow()*(n-3))):0;S.money+=tip;S.total+=tip;
  say("★★★★★".slice(0,n)+"☆☆☆☆☆".slice(0,5-n)+(tip?" · +"+fmt(tip)+" $":""),n<3,3500);
  snd(n>=4?"tip":"bad");save();
}
setInterval(function(){
  if(prev<0||S.orders<prev){prev=S.orders;return}
  if(S.orders>prev){prev=S.orders;at=Date.now()}
  if(S.orders<150||S.orders-last<25||Date.now()-at>5000||!tapping()||Date.now()-last_t<240000)return;
  if(S.quiet||screen||modal||$("xPlay")||S.tab!=="orders"||!$("modal").hidden)return;
  if(!calmEv())return;lastEv=Date.now();
  last=S.orders;last_t=Date.now();
  if(++count%2===0){dispatch();return}
  var d=D[Math.floor(Math.random()*D.length)];
  var ev={kind:"bonus",quiet:true,title:T(["Проблема у двери","Проблема біля дверей","Trouble at the door"]),desc:T(d[0]),
    opts:d[1].map(function(c){return{l:T(c[0]),s:T(["шанс на хорошую оценку ","шанс на гарну оцінку ","chance of a good rating "])+Math.round(c[1]*100)+"%",fn:function(){done(c)}}})};
  showModal(ev);
},1000);
var last_t=0;
})();
function daysToTax(){var d=gameDate();return new Date(d.getFullYear(),d.getMonth()+1,0).getDate()-d.getDate()+1}
function taxWin(rec){var f=S.firm||{},x=rec?rec.x:f.st||{},m=rec?rec.m:f.m||0,old=rec?rec.old:f.debt||0,tax=Math.round(Math.max(0,m)*.18),due=rec?rec.due:Math.round(old+Math.max(0,m)*.18),w=document.createElement("div");w.id="taxM";w.className="modal";
 function r(n,v){return '<div style="display:flex;justify-content:space-between;gap:12px;padding:3px 0"><span>'+n+'</span><b>'+(v<0?"−":"")+fmt(Math.abs(v))+' $</b></div>'}
 var h=r(L3("Доход курьеров","Дохід кур’єрів","Courier income"),x.inc||0)+r(L3("Зарплаты","Зарплати","Wages"),-(x.pay||0))+r(L3("Бензин и зарядка","Бензин і зарядка","Fuel and charging"),-(x.run||0))+r(L3("Ремонт","Ремонт","Repairs"),-(x.fix||0))+r(L3("Покупки","Покупки","Purchases"),-(x.buy||0))+'<hr>'+r(L3("Прибыль за месяц","Прибуток за місяць","Profit this month"),m)+r(L3("Налог 18%","Податок 18%","Tax 18%"),tax)+(old?r(L3("Долг с пеней","Борг із пенею","Debt with penalty"),old):"")+'<hr>'+r(L3("К оплате","До сплати","Due"),due);
 w.innerHTML='<div class="sheet" role="dialog" aria-modal="true"><h3>🧾 '+(rec?L3("Квитанция за месяц","Квитанція за місяць","Monthly receipt"):L3("Налоги","Податки","Taxes"))+'</h3><button type="button" class="x" aria-label="close">✕</button>'+h+(rec?r(L3("Уплачено","Сплачено","Paid"),rec.pay)+(rec.left?'<p style="color:#c0392b"><b>'+L3("Долг с пеней: ","Борг із пенею: ","Debt with penalty: ")+fmt(rec.left)+' $</b></p>':''):'<p>'+L3("До списания игровых дней: ","До списання ігрових днів: ","Game days until charged: ")+'<b>'+daysToTax()+'</b></p>'+(due>S.money?'<p style="color:#c0392b"><b>'+L3("Не хватает: ","Не вистачає: ","Short by: ")+fmt(Math.ceil(due-S.money))+' $</b></p>':'')+(f.prev?'<p>'+L3("За прошлый месяц уплачено: ","За минулий місяць сплачено: ","Paid last month: ")+fmt(f.prev.tax||0)+' $</p>':''))+'<small>'+L3("Покупки курьерам уменьшают прибыль. Неоплаченный остаток растёт на 10%.","Покупки кур’єрам зменшують прибуток. Несплачений залишок зростає на 10%.","Courier purchases reduce profit. Any unpaid rest grows by 10%.")+'</small></div>';
 w.querySelector(".x").onclick=function(){w.remove()};w.onclick=function(e){if(e.target===w)w.remove()};document.body.appendChild(w)}
/* === Мои дела: цель, задание дня, расходы, налоги, обслуживание, истории, отдых === */
(function(){
function NM(){return L3(["👵 Тётя Вера","👨‍💻 Программист Лев","🐱 Кошатница Эра"],["👵 Тітка Віра","👨‍💻 Програміст Лев","🐱 Котолюбка Ера"],["👵 Aunt Vera","👨‍💻 Lev the programmer","🐱 Era the cat lady"])}
function ST(){return L3([["Вера угостила пирожком.","Вера рассказала, что ждёт внука.","Внук приехал! Вера благодарит тебя."],["Лев чинит код по ночам.","Лев доделал свою игру.","Лев вписал тебя в титры."],["Кот тебя признал.","У кошки котята.","Котёнка назвали в твою честь."]],
[["Віра пригостила пиріжком.","Віра розповіла, що чекає на онука.","Онук приїхав! Віра дякує тобі."],["Лев лагодить код ночами.","Лев доробив свою гру.","Лев вписав тебе в титри."],["Кіт тебе визнав.","У кішки кошенята.","Кошеня назвали на твою честь."]],
[["Vera treated you to a pie.","Vera said she is expecting her grandson.","Her grandson is here! Vera thanks you."],["Lev fixes code at night.","Lev finished his game.","Lev put you in the credits."],["The cat accepts you.","The cat had kittens.","A kitten was named after you."]])}
function note(m){S.log=S.log||[];S.log.unshift(L3("День ","День ","Day ")+S.day+": "+m);S.log.length=Math.min(S.log.length,25)}
var say0=say;say=function(m,b,ms){if(/−.*\$/.test(m))note(m);return say0(m,b,ms)};
var se0=shiftEnd;shiftEnd=function(d,r){if(r)note(L3("🏠 Аренда транспорта −","🏠 Оренда транспорту −","🏠 Vehicle rent −")+fmt(r)+" $");return se0(d,r)};
function today(){return Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)}
function daily(){var d=S.dq;if(!d||d.day!==today()){var k=d&&d.done&&d.day===today()-1?d.streak:0;d=S.dq={day:today(),base:S.orders,streak:k,done:false}}return d}
function worn(){return ["bike","moped","car","ebike","cargo","van"].indexOf(S.cur)>=0&&((S.km||{})[S.cur]||0)>=150}
function cost(){return Math.max(20,Math.round(vp(vById(S.cur)).buy*.01))}
var tr0=doTrip;doTrip=function(a,x,y,auto){var m=S.money,r=tr0(a,x,y,auto);if(!r)return r;
 S.km=S.km||{};S.km[S.cur]=(S.km[S.cur]||0)+1;
 var gain=Math.max(0,S.money-m),adj=gain*wx(S.cur);if(worn())adj-=gain*.15;
 var tk=(S.tank||{})[S.cur];if(tk&&tk.n>0){tk.n--;adj+=tk.p}
 S.money+=adj;S.total+=adj;
 var d=daily();if(!d.done&&S.orders-d.base>=50){d.done=true;d.streak++;var w=Math.round(netNow()*(d.streak%7?15:80));S.money+=w;S.total+=w;say(L3("🎯 Задание дня! +","🎯 Завдання дня! +","🎯 Daily task! +")+fmt(w)+" $");save()}
 return r};
function rushNow(){var h=new Date().getHours();return h===8||h===9||h===17||h===18}
function wx(id){var k=0;if(badWx()&&["bike","escooter","rollers","ebike","cargo"].indexOf(id)>=0)k-=.15;if(badWx()&&id==="drone")k-=.3;if(rushNow()){if(id==="car"||id==="van")k-=.15;if(id==="bike")k+=.1}return k}
function svc(id){return Math.max(20,Math.round(vp(vById(id)).buy*.01))}
function fill(id){var v=vById(id),t=tripFor(v),p=Math.min(t.fuel,t.gross*.8)*.65;return {p:p,cost:Math.ceil(p*50*.85)}}
window.__vx=function(id){if(!S.veh[id])return"";var h="",v=vById(id);
 if(["bike","moped","car","ebike","cargo","van"].indexOf(id)>=0){var km=Math.min(150,(S.km||{})[id]||0);
  h+='<div>🔧 '+L3("Износ","Знос","Wear")+': '+km+'/150'+(km>=150?' ⚠️ −15%':'')+'<progress style="width:100%" max="150" value="'+km+'"></progress>'+(km>=75?'<button type="button" class="b plain" data-tr="svc:'+id+'">'+L3("Обслужить за ","Обслужити за ","Service for ")+fmt(svc(id))+' $</button>':'')+'</div>'}
 if(v.fuel){var n=((S.tank||{})[id]||{}).n||0;
  h+='<div>⛽ '+L3("Бак: рейсов оплачено ","Бак: рейсів оплачено ","Tank: prepaid trips ")+n+'/50'+(n?'':'<br><button type="button" class="b plain" data-tr="fill:'+id+'">'+L3("Полный бак, на 15% дешевле: ","Повний бак, на 15% дешевше: ","Full tank, 15% cheaper: ")+fmt(fill(id).cost)+' $</button>')+'</div>'}
 if(id==="bike"||id==="escooter")h+='<small>'+L3("Непогода: −15% дохода.","Негода: −15% доходу.","Bad weather: −15% income.")+(id==="bike"?L3(" Час пик (8–10, 17–19): +10%."," Година пік (8–10, 17–19): +10%."," Rush hour (8–10, 17–19): +10%."):'')+'</small>';
 if(id==="car")h+='<small>'+L3("Непогода не мешает. Час пик (8–10, 17–19): пробки, −15%.","Негода не заважає. Година пік (8–10, 17–19): затори, −15%.","Weather is no problem. Rush hour (8–10, 17–19): traffic, −15%.")+'</small>';
 return h};
document.addEventListener("click",function(e){var el=e.target.closest("[data-tr]");if(!el)return;var a=el.getAttribute("data-tr").split(":"),id=a[1];
 if(a[0]==="svc"){var c=svc(id);if(S.money<c){say(L3("Не хватает денег","Бракує грошей","Not enough money"),true);return}S.money-=c;S.km[id]=0;note(L3("🔧 Обслуживание −","🔧 Обслуговування −","🔧 Service −")+fmt(c)+" $")}
 else{var f=fill(id);if(S.money<f.cost){say(L3("Не хватает денег","Бракує грошей","Not enough money"),true);return}S.money-=f.cost;S.tank=S.tank||{};S.tank[id]={n:50,p:f.p};note("⛽ −"+fmt(f.cost)+" $")}
 save();update();renderTab()});
function row(h){return '<div style="border-top:1px solid #8884;padding:8px 0;text-align:left">'+h+'</div>'}
function btn(k,t){return ' <button type="button" class="b plain" data-k="'+k+'">'+t+'</button>'}
function body(){
 var d=daily(),v=VEH.filter(function(v){return v.buy&&S.veh[v.id]!=="own"})[0],h="<h3>📋 "+L3("Мои дела","Мої справи","My tasks")+"</h3>";
  if(window.__cityGoal)h+=row(window.__cityGoal());
 h+=row(L3("🎯 Задание дня: ","🎯 Завдання дня: ","🎯 Daily task: ")+Math.min(50,S.orders-d.base)+"/50 "+L3("заказов","замовлень","orders")+(d.done?" ✅":"")+"<br>"+L3("Серия: ","Серія: ","Streak: ")+d.streak+L3(" дн., на 7-й большая награда"," дн., на 7-й велика нагорода"," days, big reward on day 7"));
 var bed=S.bed||0;h+=row(L3("🛏 Кровать ","🛏 Ліжко ","🛏 Bed ")+bed+L3("/3: +15% к отдыху за уровень","/3: +15% до відпочинку за рівень","/3: +15% rest speed per level")+(bed<3?btn("bed",fmt(500*Math.pow(4,bed))+" $"):""));
 var r=S.reg||[0,0,0];S.story=S.story||[0,0,0];
 h+=row("<b>💬 "+L3("Постоянные клиенты","Постійні клієнти","Regular clients")+"</b>"+NM().map(function(n,i){var k=S.story[i],need=[3,6,10][k];return "<br>"+n+": "+L3("дружба ","дружба ","friendship ")+(r[i]||0)+(k?" · "+ST()[i][k-1]:"")+(k<3&&(r[i]||0)>=need?btn("s"+i,L3("Читать и получить награду","Читати й отримати нагороду","Read and claim reward")):"")}).join(""));
 h+=row("<b>📒 "+L3("Списания","Списання","Charges")+"</b><br>"+((S.log||[]).slice(0,10).join("<br>")||L3("Пока пусто","Поки порожньо","Nothing yet")));
 return h+btn("x",L3("Закрыть","Закрити","Close"))}
var b=document.createElement("button");b.type="button";b.textContent="📋";b.setAttribute("aria-label","Мои дела");
b.style.cssText="position:fixed;left:10px;bottom:calc(10px + env(safe-area-inset-bottom,0px));z-index:9;width:52px;height:52px;border-radius:50%;border:2px solid #00a082;background:#fff;font-size:24px";
window.myWin=function(){b.onclick()};
b.onclick=function(){var w=document.createElement("div");w.id="myM";w.className="modal";
 var c=document.createElement("div");c.className="sheet";w.appendChild(c);document.body.appendChild(w);w.onclick=function(e){if(e.target===w)w.remove()};c.innerHTML=body();
 c.onclick=function(e){var k=e.target.getAttribute("data-k");if(!k)return;if(k==="x")return w.remove();
  if(k==="fix"){var p=cost();if(S.money<p)return;S.money-=p;S.km[S.cur]=0;note(L3("🔧 Обслуживание −","🔧 Обслуговування −","🔧 Service −")+fmt(p)+" $")}
  else if(k==="bed"){var q=500*Math.pow(4,S.bed||0);if(S.money<q)return;S.money-=q;S.bed=(S.bed||0)+1;note(L3("🛏 Кровать −","🛏 Ліжко −","🛏 Bed −")+fmt(q)+" $")}
  else{var i=+k[1],g=Math.round(netNow()*20*(S.story[i]+1));S.story[i]++;S.money+=g;S.total+=g;say("💬 +"+fmt(g)+" $")}
  save();update();c.innerHTML=body()}};
})();

/* Бесконечная улица: каждый следующий экран новый */
(function(){
var sight=window.__sight,bag=[],count=0,A,B;
function pickLoc(prev){
  if(!bag.length)bag=LOCS.map(function(_,i){return i}).sort(function(){return Math.random()-.5});
  var i=bag.pop();if(i===prev&&bag.length){var j=bag.pop();bag.push(i);i=j}return i}
function make(i){var art=count++%4===0&&sight?sight():null;return {i:i,art:art}}
function part(s,k){
  var L=LOCS[s.i];
  if(k==="far")return L.far();
  if(k==="mid")return s.art||L.mid()+(L.id==="center"||L.id==="suburb"?shops():"");
  return s.art?"":(L.id==="center"?props():L.near())}
function strip(k,h){return '<svg class="layer '+k+'" viewBox="0 0 800 '+h+'" preserveAspectRatio="none" aria-hidden="true"><g>'+part(A,k)+'</g><g transform="translate(400,0)">'+part(B,k)+'</g></svg>'}
function label(){
  window.__atSight=!!A.art;
  var n=$("locName");if(n&&!A.art)n.textContent=t("loc."+LOCS[A.i].id)}
layersHTML=function(){count=0;A=make(locIdx);B=make(pickLoc(locIdx));window.__atSight=!!A.art;return strip("far",80)+strip("mid",80)+strip("near",30)};
window.__sight=function(){return null};
nextLocation=function(){qAdd("locs",1)};
document.addEventListener("animationiteration",function(e){
  var el=e.target;if(e.animationName!=="scroll"||!el.classList||!A)return;
  var g=el.querySelectorAll(":scope>g");if(g.length<2)return;
  if(el.classList.contains("deco")){
    if(!el._base)el._base=g[0].innerHTML;
    g[0].innerHTML=g[1].innerHTML;
    g[1].innerHTML=Math.random()<.5?'<g transform="translate(400,0) scale(-1,1)">'+el._base+'</g>':el._base;return}
  var k=["far","mid","near"].filter(function(c){return el.classList.contains(c)})[0];if(!k)return;
  g[0].innerHTML=g[1].innerHTML;
  if(k==="mid"){A=B;B=make(pickLoc(A.i));locIdx=A.i;label()}
  g[1].innerHTML=part(B,k);
});
var l=$("layers");if(l){l.innerHTML=layersHTML();label()}
})();
/* === Сюжет, перенос сохранения, заработок в отсутствие === */
(function(){
var T=function(a){return L3(a[0],a[1],a[2])};
var cities=function(){return Object.keys(S.cities||{}).length},crew=function(){return S.firm&&S.firm.c?S.firm.c.length:0},ords=function(){return S.orders||0};
var own=function(){return Object.keys(S.veh).filter(function(k){return k!=="foot"&&S.veh[k]==="own"}).length};
/* [название, история, задача, сколько есть, сколько нужно] */
var CH=[
[["Бедный студент","Бідний студент","Broke student"],["Стипендия кончилась, а за общежитие платить нечем. Сосед подсказал: в доставке берут всех. Ты надеваешь старые кроссовки и идёшь за первым заказом.","Стипендія скінчилась, а за гуртожиток платити нічим. Сусід підказав: у доставку беруть усіх. Ти взуваєш старі кросівки й ідеш по перше замовлення.","Your stipend is gone and rent is due. A roommate says delivery takes anyone. You lace up old sneakers and go."],["Доставь 25 заказов","Достав 25 замовлень","Deliver 25 orders"],ords,25],
[["Первые колёса","Перші колеса","First wheels"],["Ноги гудят после пар и смен. Пора накопить на свой транспорт и брать заказы дальше.","Ноги гудуть після пар і змін. Час назбирати на власний транспорт.","Your legs ache. Time to save up for your own ride."],["Купи свой транспорт","Купи власний транспорт","Buy your own vehicle"],own,1],
[["Своё имя","Своє ім’я","A name for yourself"],["Клиенты спрашивают именно тебя. Диплом пылится, зато в кармане впервые есть деньги.","Клієнти питають саме тебе. Диплом припадає пилом, зате вперше є гроші.","Customers ask for you by name. For the first time you have money."],["Доставь 500 заказов","Достав 500 замовлень","Deliver 500 orders"],ords,500],
[["Своя фирма","Своя фірма","Your own firm"],["Заказов больше, чем ты успеваешь. Вчерашний студент открывает фирму и ищет первого сотрудника.","Замовлень більше, ніж встигаєш. Вчорашній студент відкриває фірму.","Too many orders for one person. You open your own firm."],["Найми первого курьера","Найми першого кур’єра","Hire your first courier"],crew,1],
[["Новый город","Нове місто","A new city"],["В родном городе тебя знают все. Ты собираешь чемодан: пора открываться в новом.","У рідному місті тебе знають усі. Час відкриватися в новому.","Everyone here knows you. Time to pack and expand."],["Открой новый город","Відкрий нове місто","Unlock a new city"],cities,1],
[["Команда","Команда","The crew"],["Телефон не умолкает. Одному курьеру не справиться, нужна команда.","Телефон не вмовкає. Потрібна команда.","The phone never stops. You need a team."],["Найми 3 курьеров","Найми 3 кур’єрів","Hire 3 couriers"],crew,3],
[["Сеть доставки","Мережа доставки","Delivery network"],["Конкуренты заметили тебя. Кто займёт новые города первым, тот и останется.","Конкуренти помітили тебе. Хто перший займе нові міста, той залишиться.","Rivals noticed you. Whoever takes the cities first stays."],["Открой 3 новых города","Відкрий 3 нових міста","Unlock 3 new cities"],cities,3],
[["Легенда","Легенда","Legend"],["Журнал просит интервью: как бедный студент построил империю доставки? Осталось поставить последний флаг.","Журнал просить інтерв’ю: як бідний студент збудував імперію доставки?","A magazine asks how a broke student built a delivery empire."],["Открой 5 новых городов","Відкрий 5 нових міст","Unlock 5 new cities"],cities,5]];
function st(){return S.story||(S.story={i:0,seen:-1})}
function busy(){return [].some.call(document.querySelectorAll(".modal,#modal,#help,#xPlay,.topnote"),function(m){return m.getClientRects().length})}
function box(title,body,btns){
  var w=document.createElement("div");w.className="modal";w.style.zIndex=80;
  w.innerHTML='<div class="evcard st" role="dialog" aria-modal="true"><h3>'+title+'</h3>'+body+'</div>';
  btns.forEach(function(b,k){var e=document.createElement("button");e.type="button";e.className="st-b"+(k?" two":"");e.textContent=b[0];e.onclick=function(){if(b[1]&&b[1](w)===false)return;w.remove()};w.firstChild.appendChild(e)});
  document.body.appendChild(w);return w}
function head(i){return T(["Глава ","Розділ ","Chapter "])+(i+1)+". "+T(CH[i][0])}
function goal(c){return '<p><b>🎯 '+T(c[2])+'</b>: '+Math.min(c[3](),c[4])+' / '+c[4]+'</p>'}
var ok=function(){return T(["Понятно","Зрозуміло","Got it"])};
function pay(n){var r=Math.max(50,Math.round(netNow()*n));S.money+=r;S.total+=r}
var stHide=-1;
function topGoal(title,body,btn,fn){
  var o=document.getElementById("stTop");if(o){if(o.getAttribute("data-k")===title+!!fn)return;o.remove()}
  var w=document.createElement("div");w.id="stTop";w.setAttribute("role","status");w.setAttribute("data-k",title+!!fn);
  w.style.cssText="position:fixed;z-index:70;top:calc(8px + env(safe-area-inset-top,0px));left:12px;right:12px;max-width:420px;margin:0 auto;padding:6px 6px 6px 12px;border-radius:14px;background:var(--surface);color:var(--fg);border:1px solid var(--line);box-shadow:0 4px 14px rgba(0,0,0,.18);font-size:13px;line-height:1.35;display:flex;align-items:center;gap:8px";
  w.innerHTML='<div style="flex:1;min-width:0"><b style="display:block">📖 '+title+'</b>'+body+'</div>';
  function add(t,css,f){var e=document.createElement("button");e.type="button";e.textContent=t;e.style.cssText="flex:none;min-width:40px;min-height:40px;border:0;border-radius:10px;font-weight:800;cursor:pointer;"+css;e.onclick=f;w.appendChild(e)}
  if(fn)add(btn,"padding:0 12px;background:#3f8f75;color:#fff",function(){w.remove();fn()});
  add("✕","background:transparent;color:var(--muted)",function(){if(fn)stHide=st().i;w.remove()});
  document.body.appendChild(w);if(!fn)setTimeout(function(){w.remove()},5000);
}
function show(manual){
  var q=st();
  if(q.i>=CH.length){if(manual)box(T(["Сюжет пройден","Сюжет пройдено","Story complete"]),'<p>'+T(["Бедный студент стал хозяином империи доставки.","Бідний студент став власником імперії доставки.","The broke student now runs a delivery empire."])+'</p>',[[ok()]]);return}
  var c=CH[q.i],i=q.i;
  if(c[3]()>=c[4]&&q.seen>=i){
    var a=Math.max(50,Math.round(netNow()*25)),b=Math.max(50,Math.round(netNow()*10));
    var done=function(n,rest){return function(){if(st().i!==i)return;pay(n);if(rest)S.energy=maxEnergy();st().i++;save();snd("ach")}};
    var open=function(){box(head(i)+" ✓",'<p>'+T(["Глава пройдена! Как отпразднуешь?","Розділ пройдено! Як відсвяткуєш?","Chapter complete! How will you celebrate?"])+'</p>',
      [[T(["Премия","Премія","Bonus"])+" +"+fmt(a)+" $",done(25)],[T(["Отдых: вся энергия и +","Відпочинок: вся енергія і +","Rest: full energy and +"])+fmt(b)+" $",done(10,true)]])};
    if(manual)open();else if(stHide!==i)topGoal(head(i),T(["Глава пройдена","Розділ пройдено","Chapter complete"]),T(["Забрать","Забрати","Claim"]),open);
  }else if(q.seen<i||manual){q.seen=i;save();if(manual)box(head(i),'<p>'+T(c[1])+'</p>'+goal(c),[[ok()]]);else topGoal(head(i),'🎯 '+T(c[2])+': '+Math.min(c[3](),c[4])+' / '+c[4])}
}
setInterval(function(){
  if(screen||!S.started||document.hidden||busy())return;
  var q=st(),c=CH[q.i];if(c&&(q.seen<q.i||c[3]()>=c[4]))show()},2500);

/* --- перенос сохранения --- */
function code(){save();return "KR1."+btoa(unescape(encodeURIComponent(JSON.stringify(S))))}
function area(v){return '<textarea class="st-t" rows="4" spellcheck="false">'+v+'</textarea><p class="st-m"></p>'}
function exportBox(){
  var w=box(T(["Сохранение","Збереження","Your save"]),'<p>'+T(["Скопируй код и сохрани, например, в заметках.","Скопіюй код і збережи, наприклад, у нотатках.","Copy this code and keep it, for example in your notes."])+'</p>'+area(code()),
    [[T(["Скопировать","Скопіювати","Copy"]),function(){var a=w.querySelector("textarea"),m=w.querySelector(".st-m");a.select();var done=false;try{done=document.execCommand("copy")}catch(e){}
      m.textContent=done?T(["Скопировано ✓","Скопійовано ✓","Copied ✓"]):T(["Выдели код и скопируй вручную","Виділи код і скопіюй вручну","Select and copy it manually"]);return false}],[T(["Закрыть","Закрити","Close"])]])}
function importBox(){
  var armed=false,w=box(T(["Загрузить сохранение","Завантажити збереження","Load a save"]),'<p>'+T(["Вставь код. Текущий прогресс заменится.","Встав код. Поточний прогрес заміниться.","Paste your code. Current progress is replaced."])+'</p>'+area(""),
    [[T(["Загрузить","Завантажити","Load"]),function(){var m=w.querySelector(".st-m"),d;
      try{d=JSON.parse(decodeURIComponent(escape(atob(w.querySelector("textarea").value.replace(/\s/g,"").replace(/^KR1\./,"")))));if(typeof d.money!=="number"||!d.veh||!d.lv)throw 0}
      catch(e){m.textContent=T(["Код не подходит: проверь, что он скопирован целиком","Код не підходить: перевір, чи скопійовано повністю","Bad code: check that you copied all of it"]);return false}
      if(!armed){armed=true;m.textContent=T(["Нажми ещё раз, чтобы заменить прогресс","Натисни ще раз, щоб замінити прогрес","Tap again to replace your progress"]);return false}
      d.ts=Date.now();
      try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){m.textContent=T(["Браузер не дал сохранить","Браузер не дав зберегти","The browser refused to save"]);return false}
      save=function(){};cloudPush=function(){};location.reload();return false}],[T(["Отмена","Скасувати","Cancel"])]])}
window.__saveRow=function(){return '<div class="card"><h3>'+T(["Перенос прогресса","Перенесення прогресу","Move progress"])+'</h3><div class="st-row"><button type="button" data-st="out">'+T(["Скопировать","Скопіювати","Export"])+'</button><button type="button" data-st="in">'+T(["Загрузить","Завантажити","Import"])+'</button></div></div>'};
document.addEventListener("click",function(e){var b=e.target.closest("[data-st]");if(!b)return;var k=b.getAttribute("data-st");if(k==="out")exportBox();else if(k==="in")importBox();else show(true)});

/* --- пока тебя не было: не больше 2 часов --- */
var away=localTs;
function welcome(since){
  var min=Math.min(120,(Date.now()-since)/60000);
  if(!since||min<10||S.orders<20||busy())return;
  var sum=Math.round(netNow()*min*0.4);
  S.money+=sum;S.total+=sum;save();
  box(T(["Пока тебя не было","Поки тебе не було","While you were away"]),'<p>'+T(["Напарник развёз часть заказов и оставил твою долю:","Напарник розвіз частину замовлень і залишив твою частку:","Your buddy covered some orders and left your share:"])+'</p><div class="evamt">+'+fmt(sum)+' $</div>',[[T(["Забрать","Забрати","Nice"])]])}
setTimeout(function(){welcome(away)},2500);
var left=0;
document.addEventListener("visibilitychange",function(){if(document.hidden)left=Date.now();else{welcome(left);left=0}});
if(screen)renderScreen();
})();
})();

;

(function(){
var w=document.querySelector('.wrap'),v=document.getElementById('view'),m=document.createElement('div');
m.id='mini';m.innerHTML='<button type="button" id="moreB">Ещё ▾</button><button type="button" id="eveB">☀️ День</button>';
w.appendChild(m);document.body.classList.add('eve');
function mini(){var L=window.__L3,b=document.body.classList;m.firstChild.textContent=b.contains('more')?L('Свернуть ▴','Згорнути ▴','Less ▴'):L('Ещё ▾','Ще ▾','More ▾');m.lastChild.textContent=b.contains('eve')?L('☀️ День','☀️ День','☀️ Day'):L('🌆 Вечер','🌆 Вечір','🌆 Evening')}
m.firstChild.onclick=function(){document.body.classList.toggle('more');mini()};
m.lastChild.onclick=function(){document.body.classList.toggle('eve');mini()};
document.addEventListener('applang',mini);mini();
function lamps(){var sc=document.getElementById('scene');if(!sc||sc.querySelector('.lamps2'))return;var d=document.createElement('div');d.className='lamps2';sc.insertBefore(d,sc.querySelector('.road'))}
new MutationObserver(lamps).observe(v,{childList:true});lamps();
})();

;

/* Благодарность звёздами. Впишите адрес своего воркера: */
var DONATE_URL="https://tight-salad-f8a8rysak-top.dimau4804.workers.dev";
(function(){
var mid=document.querySelector(".head .mid");if(!mid)return;
var b=document.createElement("button");b.type="button";b.id="donB";b.textContent="🎁 Поддержать";mid.appendChild(b);
b.onclick=function(){
  var L=window.__L3,w=document.createElement("div");w.id="don";w.className="modal";
  w.innerHTML='<div class="evcard" role="dialog" aria-modal="true"><h3>🎁 '+L("Подарок автору","Подарунок автору","Gift to the author")+'</h3><p>'+L("Откройте профиль @Tarelka_32 и выберите «Отправить подарок».","Відкрийте профіль @Tarelka_32 і виберіть «Надіслати подарунок».","Open the @Tarelka_32 profile and choose “Send a gift”.")+'</p><button type="button" class="b main" id="donGift">'+L("Открыть профиль","Відкрити профіль","Open profile")+'</button><div class="row">'+[10,50,100].map(function(n){return '<button type="button" class="b plain" data-n="'+n+'">⭐ '+n+'</button>'}).join("")+'</div><input type="number" inputmode="numeric" min="1" max="10000" placeholder="'+L("Своя сумма","Своя сума","Custom amount")+'"><p id="donMsg"></p><button type="button" class="b main" id="donGo">'+L("Подарить","Подарувати","Send gift")+'</button><button type="button" class="b plain" id="donX">'+L("Закрыть","Закрити","Close")+'</button></div>';
  document.body.appendChild(w);
  if(!DONATE_URL)w.querySelectorAll(".row,input,#donGo").forEach(function(x){x.hidden=true});
  var inp=w.querySelector("input"),msg=w.querySelector("#donMsg"),go=w.querySelector("#donGo");
  w.onclick=function(e){
    var t=e.target;
    if(t.dataset.n)inp.value=t.dataset.n;
    if(t.id==="donX"||t===w)w.remove();
    if(t.id==="donGift"){var a=window.Telegram&&window.Telegram.WebApp,u="https://t.me/Tarelka_32";if(a&&a.initData)a.openTelegramLink(u);else window.open(u,"_blank")}
    if(t!==go)return;
    var n=Number(inp.value),tg=window.Telegram&&window.Telegram.WebApp;
    if(!Number.isInteger(n)||n<1||n>10000){msg.textContent=window.__L3("Введите число от 1 до 10000","Введіть число від 1 до 10000","Enter a number from 1 to 10000");return}
    if(!tg||!tg.initData){msg.textContent=window.__L3("Звёзды работают, когда игра открыта в Telegram","Зірки працюють, коли гру відкрито в Telegram","Stars work when the game is open in Telegram");return}
    if(!DONATE_URL){msg.textContent=window.__L3("Оплата ещё не подключена","Оплату ще не підключено","Payments are not set up yet");return}
    go.disabled=true;msg.textContent=window.__L3("Открываю оплату…","Відкриваю оплату…","Opening payment…");
    fetch(DONATE_URL+"/invoice",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({amount:n})})
      .then(function(r){if(!r.ok)throw r.status;return r.json()})
      .then(function(d){tg.openInvoice(d.url,function(st){go.disabled=false;msg.textContent=st==="paid"?window.__L3("Спасибо большое! ⭐","Щиро дякую! ⭐","Thank you so much! ⭐"):window.__L3("Оплата не прошла","Оплата не пройшла","Payment failed")})})
      .catch(function(e){go.disabled=false;msg.textContent=window.__L3("Не получилось (","Не вийшло (","Something went wrong (")+(e&&e.message||e)+")"});
  };
};
})();

;

/* приветствие при первом входе */
(function(){
  return;
  var w=document.createElement("div");w.id="hello";w.className="modal";w.style.zIndex="1000";
  var Y=document.documentElement.lang||"ru";
  w.innerHTML='<div class="evcard" role="dialog" aria-modal="true" style="text-align:center"><h3>👋 Приветствую в игре «Симулятор курьера»!</h3><p>Доставляй заказы, зарабатывай и развивай своего курьера.</p><button type="button" class="b main" style="flex:none;height:52px;min-height:52px">Начать</button></div>';
  if(Y!=="ru"){var u=Y==="uk";w.querySelector("h3").textContent=u?"👋 Вітаю у грі «Симулятор кур’єра»!":"👋 Welcome to Courier Simulator!";w.querySelector("p").textContent=u?"Доставляй замовлення, заробляй і розвивай свого кур’єра.":"Deliver orders, earn and level up your courier.";w.querySelector("button").textContent=u?"Почати":"Start"}
  w.querySelector("button").onclick=function(){try{localStorage.setItem("sim-hello","1")}catch(e){}w.remove()};
  var l=typeof detect==="function"?detect():"ru",T=l==="uk"?["👋 Вітаю у грі «Симулятор кур'єра»!","Доставляй замовлення, заробляй і розвивай свого кур'єра.","Почати"]:l==="en"?["👋 Welcome to Courier Simulator!","Deliver orders, earn money and upgrade your courier.","Start"]:null;
  if(T){w.querySelector("h3").textContent=T[0];w.querySelector("p").textContent=T[1];w.querySelector("button").textContent=T[2]}
  document.body.appendChild(w);
})();

;

/* кнопки «тишина» и «поддержать» справа на сцене */
(function(){
  var h=document.querySelector(".head"),q=document.getElementById("quietB"),d=document.getElementById("donB");if(!h||!q||!d)return;
  var box=document.createElement("div");box.id="sideB";d.textContent="🎁";d.setAttribute("aria-label","Поддержать");
  box.appendChild(q);box.appendChild(d);h.appendChild(box);
})();

;

/* кнопки всегда внутри картинки */
(function(){
  var box=document.getElementById("sideB");if(!box)return;
  box.addEventListener("pointerdown",function(e){e.stopPropagation()});
  function stick(){var sc=document.getElementById("scene");if(sc&&box.parentNode!==sc&&!sc.closest("#screen"))sc.appendChild(box)}
  stick();setInterval(stick,300);
})();

;

(function(){
var T={
ru:["Как играть","Понятно, играть!",[["📦","Заказы","Нажмите «Начать смену», потом «Доставить заказ». Так вы зарабатываете."],["⚡","Силы","Если кончились, перестаньте нажимать и подождите."],["⬆️","Прокачка","Увеличивает доход и выносливость."],["🛵","Транспорт","Больше доход. Скутер с 5-го уровня, машина с 8-го."],["🧥","Одежда","Купите вещи по сезону, иначе доход меньше."],["📋","Задания","Открываются после 20 заказов."],["🏙️","Города","Открываются после 100 заказов."],["🎒", "Рюкзак", "Кнопка на экране заказов: открывает вашу сумку."], ["🤖", "Авто", "Заказы доставляются без нажатий. Открывается по ходу игры."], ["🚚", "Дальний рейс", "Кнопка с грузовиком во вкладке городов: долгая поездка за отдельную награду."], ["🏆", "Рейтинг и достижения", "Откройте меню: там таблица лучших и ваши достижения."],["🔔","Значки на сцене","🔔 тишина, 📷 достопримечательность."],["☰","Меню","Кнопка сверху справа: настройки и другие разделы."]]],
uk:["Як грати","Зрозуміло, грати!",[["📦","Замовлення","Натисніть «Почати зміну», потім «Доставити замовлення». Так ви заробляєте."],["⚡","Сили","Якщо скінчилися, перестаньте натискати й зачекайте."],["⬆️","Прокачка","Збільшує дохід і витривалість."],["🛵","Транспорт","Більший дохід. Скутер з 5-го рівня, машина з 8-го."],["🧥","Одяг","Купіть речі за сезоном, інакше дохід менший."],["📋","Завдання","Відкриваються після 20 замовлень."],["🏙️","Міста","Відкриваються після 100 замовлень."],["🎒", "Рюкзак", "Кнопка на екрані замовлень: відкриває вашу сумку."], ["🤖", "Авто", "Замовлення доставляються без натискань. Відкривається під час гри."], ["🚚", "Далекий рейс", "Кнопка з вантажівкою у вкладці міст: довга поїздка за окрему нагороду."], ["🏆", "Рейтинг і досягнення", "Відкрийте меню: там таблиця найкращих і ваші досягнення."],["🔔","Значки на сцені","🔔 тиша, 📷 памʼятка."],["☰","Меню","Кнопка зверху праворуч: налаштування та інші розділи."]]],
en:["How to play","Got it, let’s play!",[["📦","Orders","Tap Start shift, then Deliver order. That is how you earn."],["⚡","Energy","If it runs out, stop tapping and wait."],["⬆️","Upgrades","Raise your income and stamina."],["🛵","Vehicles","More income. Petrol scooter at level 5, car at level 8."],["🧥","Clothing","Buy clothes for the season or you earn less."],["📋","Quests","Unlock after 20 orders."],["🏙️","Cities","Unlock after 100 orders."],["🎒", "Backpack", "Button on the orders screen: opens your bag."], ["🤖", "Auto", "Delivers without tapping. Unlocks as you play."], ["🚚", "Long haul", "Truck button on the cities tab: a long trip for a separate reward."], ["🏆", "Rating and achievements", "Open the menu to see the leaderboard and your achievements."],["🔔","Scene icons","🔔 quiet mode, 📷 landmark."],["☰","Menu","Top right button: settings and more."]]]};
function open(){
 if(document.getElementById("help"))return;
 var l;try{l=JSON.parse(localStorage.getItem("rysak-express-v1")).lang}catch(e){}l=l||(navigator.language||"").slice(0,2);var d=T[l]||T.ru,w=document.createElement("div");w.id="help";w.className="modal";
 w.innerHTML='<div class="evcard" role="dialog" aria-modal="true"><h3>'+d[0]+'</h3>'+d[2].map(function(r){return '<div class="hi"><i>'+r[0]+'</i><div><b>'+r[1]+'</b>'+r[2]+'</div></div>'}).join("")+'<button type="button" class="b main" style="flex:none;min-height:56px">'+d[1]+'</button></div>';
 w.querySelector("button").onclick=function(){w.remove();try{localStorage.setItem("help-seen","1")}catch(e){}};
 document.body.appendChild(w);
}
var auto=false;
setInterval(function(){
 var box=document.getElementById("sideB");
 if(box&&!document.getElementById("helpB")){var b=document.createElement("button");b.type="button";b.id="helpB";b.textContent="?";b.setAttribute("aria-label","help");b.onclick=function(e){e.stopPropagation();open()};box.insertBefore(b,box.firstChild)}
 if(auto&&document.getElementById("helpB")&&![...document.querySelectorAll(".modal,#home")].some(function(m){return m.getClientRects().length})){auto=false}
},500);
})();

;

(function(){
var T={
ru:["Как играть","Понятно, играть!",[["📦","Заказы","Нажмите «Начать смену», потом «Доставить заказ». Так вы зарабатываете."],["⚡","Силы","Если кончились, перестаньте нажимать и подождите."],["⬆️","Прокачка","Увеличивает доход и выносливость."],["🛵","Транспорт","Больше доход. Скутер с 5-го уровня, машина с 8-го."],["🧥","Одежда","Купите вещи по сезону, иначе доход меньше."],["📋","Задания","Открываются после 20 заказов."],["🏙️","Города","Открываются после 100 заказов."],["🎒", "Рюкзак", "Кнопка на экране заказов: открывает вашу сумку."], ["🤖", "Авто", "Заказы доставляются без нажатий. Открывается по ходу игры."], ["🚚", "Дальний рейс", "Кнопка с грузовиком во вкладке городов: долгая поездка за отдельную награду."], ["🏆", "Рейтинг и достижения", "Откройте меню: там таблица лучших и ваши достижения."],["🔔","Значки на сцене","🔔 тишина, 📷 достопримечательность."],["☰","Меню","Кнопка сверху справа: настройки и другие разделы."]]],
uk:["Як грати","Зрозуміло, грати!",[["📦","Замовлення","Натисніть «Почати зміну», потім «Доставити замовлення». Так ви заробляєте."],["⚡","Сили","Якщо скінчилися, перестаньте натискати й зачекайте."],["⬆️","Прокачка","Збільшує дохід і витривалість."],["🛵","Транспорт","Більший дохід. Скутер з 5-го рівня, машина з 8-го."],["🧥","Одяг","Купіть речі за сезоном, інакше дохід менший."],["📋","Завдання","Відкриваються після 20 замовлень."],["🏙️","Міста","Відкриваються після 100 замовлень."],["🎒", "Рюкзак", "Кнопка на екрані замовлень: відкриває вашу сумку."], ["🤖", "Авто", "Замовлення доставляються без натискань. Відкривається під час гри."], ["🚚", "Далекий рейс", "Кнопка з вантажівкою у вкладці міст: довга поїздка за окрему нагороду."], ["🏆", "Рейтинг і досягнення", "Відкрийте меню: там таблиця найкращих і ваші досягнення."],["🔔","Значки на сцені","🔔 тиша, 📷 памʼятка."],["☰","Меню","Кнопка зверху праворуч: налаштування та інші розділи."]]],
en:["How to play","Got it, let’s play!",[["📦","Orders","Tap Start shift, then Deliver order. That is how you earn."],["⚡","Energy","If it runs out, stop tapping and wait."],["⬆️","Upgrades","Raise your income and stamina."],["🛵","Vehicles","More income. Petrol scooter at level 5, car at level 8."],["🧥","Clothing","Buy clothes for the season or you earn less."],["📋","Quests","Unlock after 20 orders."],["🏙️","Cities","Unlock after 100 orders."],["🎒", "Backpack", "Button on the orders screen: opens your bag."], ["🤖", "Auto", "Delivers without tapping. Unlocks as you play."], ["🚚", "Long haul", "Truck button on the cities tab: a long trip for a separate reward."], ["🏆", "Rating and achievements", "Open the menu to see the leaderboard and your achievements."],["🔔","Scene icons","🔔 quiet mode, 📷 landmark."],["☰","Menu","Top right button: settings and more."]]]};
function open(){
 if(document.getElementById("help"))return;
 var l;try{l=JSON.parse(localStorage.getItem("rysak-express-v1")).lang}catch(e){}l=l||(navigator.language||"").slice(0,2);var d=T[l]||T.ru,w=document.createElement("div");w.id="help";w.className="modal";
 w.innerHTML='<div class="evcard" role="dialog" aria-modal="true"><h3>'+d[0]+'</h3>'+d[2].map(function(r){return '<div class="hi"><i>'+r[0]+'</i><div><b>'+r[1]+'</b>'+r[2]+'</div></div>'}).join("")+'<button type="button" class="b main" style="flex:none;min-height:56px">'+d[1]+'</button></div>';
 w.querySelector("button").onclick=function(){w.remove();try{localStorage.setItem("help-seen","1")}catch(e){}};
 document.body.appendChild(w);
}
var auto=false;
setInterval(function(){
 var box=document.getElementById("sideB");
 if(box&&!document.getElementById("helpB")){var b=document.createElement("button");b.type="button";b.id="helpB";b.textContent="?";b.setAttribute("aria-label","help");b.onclick=function(e){e.stopPropagation();open()};box.insertBefore(b,box.firstChild)}
 if(auto&&document.getElementById("helpB")&&![...document.querySelectorAll(".modal,#home")].some(function(m){return m.getClientRects().length})){auto=false}
},500);
})();

;

(function(){
var H={
ru:{orders:"Начните смену и доставляйте заказы: это основной заработок.",up:"Прокачка повышает доход и выносливость.",veh:"Купите транспорт, чтобы зарабатывать больше.",city:"Здесь города. Открываются после 100 заказов.",wear:"Одевайтесь по сезону, иначе доход меньше.",q:"Задания открываются после 20 заказов."},
uk:{orders:"Почніть зміну й доставляйте замовлення: це основний заробіток.",up:"Прокачка збільшує дохід і витривалість.",veh:"Купіть транспорт, щоб заробляти більше.",city:"Тут міста. Відкриваються після 100 замовлень.",wear:"Одягайтеся за сезоном, інакше дохід менший.",q:"Завдання відкриваються після 20 замовлень."},
en:{orders:"Start a shift and deliver orders: this is your main income.",up:"Upgrades raise income and stamina.",veh:"Buy a vehicle to earn more.",city:"Cities unlock after 100 orders.",wear:"Dress for the season or you earn less.",q:"Quests unlock after 20 orders."}};
var off={};
setInterval(function(){
 var v=document.getElementById("view"),tab=document.body.getAttribute("data-tab");if(!v||!tab)return;
 var l;try{l=JSON.parse(localStorage.getItem("rysak-express-v1")).lang}catch(e){}
 var text=tab==="orders"?"":(H[l]||H.ru)[tab],h=document.getElementById("tabHint");
 if(!text||off[tab]){if(h)h.remove();return}
 if(!h){h=document.createElement("div");h.id="tabHint";h.innerHTML='<span></span><button type="button" aria-label="close">✕</button>';h.lastChild.onclick=function(){off[document.body.getAttribute("data-tab")]=1;h.remove()};v.parentNode.insertBefore(h,v)}
 if(h.firstChild.textContent!==text)h.firstChild.textContent=text;
},400);
})();

;

(function(){
var F={
ru:["Как работает служба",["Открывается после покупки машины.","В каждом городе можно нанять до 4 курьеров.","Курьер начинает пешком: транспорт, сумку и форму покупаете вы.","Зарплата платится каждый день, налог и отчёт за месяц видны ниже."]],
uk:["Як працює служба",["Відкривається після купівлі машини.","У кожному місті можна найняти до 4 курʼєрів.","Курʼєр починає пішки: транспорт, сумку та форму купуєте ви.","Зарплата платиться щодня, податок і звіт за місяць видно нижче."]],
en:["How your company works",["Unlocks after you buy the car.","You can hire up to 4 couriers in each city.","Couriers start on foot: you buy their transport, bag and uniform.","Wages are paid daily; tax and the monthly report are shown below."]]};
setInterval(function(){
 var g=document.querySelector('[aria-label="Поддержать"]');if(g&&window.__donate)g.style.display="none";
 var f=document.getElementById("firm");if(!f)return;
 var l;try{l=JSON.parse(localStorage.getItem("rysak-express-v1")).lang}catch(e){}
 if(!F[l])l="ru";var d=document.getElementById("firmHelp");
 if(d&&d.getAttribute("data-l")===l)return;if(d)d.remove();
 d=document.createElement("details");d.id="firmHelp";d.className="card";d.setAttribute("data-l",l);d.style.marginTop="12px";
 d.innerHTML='<summary style="font-weight:800;min-height:32px">ℹ️ '+F[l][0]+'</summary>'+F[l][1].map(function(x){return '<p style="margin:8px 0 0">'+x+'</p>'}).join("");
 f.parentNode.insertBefore(d,f);
},500);
})();

;

(function(){
  var open={},view=document.getElementById("view");
  if(!view)return;
  function fold(){
    var h=view.querySelector("h2"),title=h?h.textContent:"";
    var lg=document.documentElement.lang,label=lg==="uk"?"Докладніше":lg==="en"?"Information":"Подробнее";
    view.querySelectorAll(".vcard").forEach(function(c){
      var id=(c.className.match(/\bv-(\w+)/)||[])[1],d=c.querySelector(":scope>.vinfo");
      if(!d){
        d=document.createElement("details");d.className="vinfo";d.open=!!open[id];
        d.innerHTML="<summary></summary><div class=\"vbody\"></div>";
        d.firstChild.textContent=label;
        d.addEventListener("toggle",function(){open[id]=d.open});
        c.insertBefore(d,c.querySelector(":scope>.btns"));
      }
      Array.prototype.slice.call(c.children).forEach(function(el){
        if(el!==d&&!el.matches(".top,.vimg,.btns"))d.lastChild.appendChild(el);
      });
    });
  }
  new MutationObserver(fold).observe(view,{childList:true,subtree:true});
  fold();
})();

;

(function(){
  var STEPS=[[0,"Новичок","Новачок","Rookie"],[50,"Разносчик","Рознощик","Runner"],[200,"Курьер","Курʼєр","Courier"],[600,"Знаток района","Знавець району","Local expert"],[1500,"Профи","Профі","Pro"],[4000,"Мастер доставки","Майстер доставки","Delivery master"],[10000,"Легенда города","Легенда міста","City legend"],[25000,"Рысак","Рисак","The Trotter"]];
  setInterval(function(){
    var h=new Date().getHours(),day=h>=7&&h<19,home=document.getElementById("home");
    if(home){
      home.classList.toggle("day",day);
      var st=home.querySelectorAll("#sky stop");
      if(st.length>1){st[0].setAttribute("stop-color",day?"#6fc0ff":"#1d2559");st[1].setAttribute("stop-color",day?"#dff3ff":"#5a5fa8")}
    }
    var jobs=document.getElementById("jobs");if(!jobs)return;
    var d={};try{d=JSON.parse(localStorage.getItem("rysak-express-v1"))||{}}catch(e){}
    var n=d.orders||0,li=d.lang==="uk"?2:d.lang==="en"?3:1,i=0;
    while(i+1<STEPS.length&&n>=STEPS[i+1][0])i++;
    var next=STEPS[i+1],box=document.getElementById("rankBox");
    if(!box){box=document.createElement("div");box.id="rankBox";jobs.parentNode.insertBefore(box,jobs)}
    var html="<div><span>🏅 "+STEPS[i][li]+"</span><span>"+(next?n+" / "+next[0]:n)+"</span></div>"+(next?'<progress max="'+(next[0]-STEPS[i][0])+'" value="'+(n-STEPS[i][0])+'"></progress><small class="muted">'+["","Следующее звание: ","Наступне звання: ","Next rank: "][li]+next[li]+"</small>":"");
    if(box.dataset.h!==html){box.dataset.h=html;box.innerHTML=html}
  },500);
})();

;
(function(){
  var tg=window.Telegram&&window.Telegram.WebApp,busy=false;
  if(!tg||!tg.initData)return;
  function ack(){try{return Number(localStorage.getItem("rysak-reset"))||0}catch(e){return 0}}
  function check(){
    if(busy)return;
    var A=window.__adm;
    fetch("https://tight-salad-f8a8rysak-top.dimau4804.workers.dev/check",{method:"POST",body:JSON.stringify({init:tg.initData,ack:ack(),op:A.apply([]),stats:A.stats()})})
    .then(function(r){return r.json()}).then(function(d){
      var box=document.getElementById("banBox");
      if(d.banned){
        if(!box){box=document.createElement("div");box.id="banBox";box.textContent="⛔ Вы заблокированы. Напишите в поддержку через чат бота.";
          box.style.cssText="position:fixed;inset:0;z-index:2147483647;background:#1C1C1A;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;padding:32px;font:700 20px sans-serif";
          document.body.appendChild(box)}
        return}
      if(box)box.remove();
      if(d.reset&&d.reset!==ack()){busy=true;window.__wipe(function(){try{localStorage.setItem("rysak-reset",d.reset)}catch(e){return}location.reload()});return}
      A.apply(d.ops);
    }).catch(function(){});
  }
  setTimeout(check,4000);setInterval(check,30000);
})();
