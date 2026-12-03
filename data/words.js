const raw = {
 Food: [
 ['apple','яблуко','I eat an apple every day.'],['bread','хліб','We buy fresh bread.'],['cheese','сир','I like cheese.'],['rice','рис','We have rice for dinner.'],['soup','суп','The soup is hot.'],['carrot','морква','A carrot is orange.'],['grape','виноградина','This grape is sweet.'],['butter','масло','Put butter on the toast.'],['meal','прийом їжі','Breakfast is my first meal.'],['hungry','голодний','I am hungry.']],
 Travel: [
 ['journey','подорож','It was a long journey.'],['ticket','квиток','I bought a train ticket.'],['airport','аеропорт','We are at the airport.'],['luggage','багаж','My luggage is heavy.'],['hotel','готель','Our hotel is near the sea.'],['map','карта','I need a map.'],['passport','паспорт','Take your passport.'],['flight','авіарейс','Our flight is at noon.'],['beach','пляж','We walk on the beach.'],['abroad','за кордоном','She studies abroad.']],
 'Daily life': [
 ['wake up','прокидатися','I wake up at seven.'],['breakfast','сніданок','We have breakfast together.'],['work','працювати','I work on Monday.'],['study','навчатися','I study English.'],['clean','прибирати','I clean my room.'],['cook','готувати','We cook dinner.'],['shopping','покупки','I go shopping on Friday.'],['rest','відпочивати','I rest after work.'],['exercise','фізичні вправи','Exercise is good for you.'],['sleep','спати','I sleep eight hours.']],
 Feelings: [
 ['happy','щасливий','I feel happy today.'],['sad','сумний','She is sad.'],['excited','схвильований від радості','I am excited about the trip.'],['tired','втомлений','He is tired after school.'],['angry','сердитий','Do not be angry.'],['nervous','знервований','I am nervous before the test.'],['worried','стурбований','She is worried about her friend.'],['proud','гордий','I am proud of you.'],['calm','спокійний','Stay calm.'],['surprised','здивований','He was surprised.']]
};
export const colors = ['#D4F17E','#EFA1DC','#A6B6FA','#FBE5A1'];
export const topics = Object.keys(raw).map((name,i)=>({name,color:colors[i],words:raw[name].map(([en,ua,example],j)=>({id:`${i}-${j}`,en,ua,example,topic:name}))}));
export const allWords = topics.flatMap(t=>t.words);
export const questions = topics.flatMap(t=>t.words.slice(0,5).map((w,i)=>({id:w.id,word:w.en,correct:w.ua,options:[w.ua,t.words[(i+2)%10].ua,t.words[(i+4)%10].ua,t.words[(i+6)%10].ua].map((_,j,a)=>a[(j+i)%4])})));
