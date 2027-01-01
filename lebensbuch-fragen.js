/* Plauschpartner – feste Lebensbuch-Fragen (01.01.2027).
   Die Figur liest diese Fragen wörtlich vor; dadurch wird jede Frage je Stimme nur
   einmal vertont und danach aus dem Zwischenspeicher abgespielt.
   Format je Eintrag: [Sie-Form, du-Form] */
window.LB_FRAGEN = {
 kindheit: [
  ["Wo sind Sie geboren, und wie sah es dort aus, wo Sie als Kind gelebt haben?","Wo bist du geboren, und wie sah es dort aus, wo du als Kind gelebt hast?"],
  ["Erzählen Sie mir von Ihren Eltern. Was für Menschen waren sie?","Erzähl mir von deinen Eltern. Was für Menschen waren sie?"],
  ["Hatten Sie Geschwister? Wie war das Verhältnis zwischen Ihnen?","Hattest du Geschwister? Wie war das Verhältnis zwischen euch?"],
  ["Welches Spiel haben Sie als Kind am liebsten gespielt, und mit wem?","Welches Spiel hast du als Kind am liebsten gespielt, und mit wem?"],
  ["Gibt es einen Geruch oder ein Essen, das Sie sofort an Ihre Kindheit erinnert?","Gibt es einen Geruch oder ein Essen, das dich sofort an deine Kindheit erinnert?"],
  ["Wie sah ein ganz normaler Sonntag in Ihrer Familie aus?","Wie sah ein ganz normaler Sonntag in deiner Familie aus?"],
  ["Was haben Sie als Kind angestellt, worüber Sie heute noch schmunzeln?","Was hast du als Kind angestellt, worüber du heute noch schmunzelst?"],
  ["Wer außer Ihren Eltern war in Ihrer Kindheit besonders wichtig für Sie?","Wer außer deinen Eltern war in deiner Kindheit besonders wichtig für dich?"]
 ],
 schule: [
  ["Wie war Ihr erster Schultag? Woran erinnern Sie sich noch?","Wie war dein erster Schultag? Woran erinnerst du dich noch?"],
  ["Wie sah Ihre Schule aus, und wie kamen Sie jeden Tag dorthin?","Wie sah deine Schule aus, und wie bist du jeden Tag dorthin gekommen?"],
  ["Welches Fach mochten Sie am liebsten, und welches gar nicht?","Welches Fach mochtest du am liebsten, und welches gar nicht?"],
  ["Gab es eine Lehrerin oder einen Lehrer, an den Sie sich besonders erinnern?","Gab es eine Lehrerin oder einen Lehrer, an den du dich besonders erinnerst?"],
  ["Wer war damals Ihre beste Freundin oder Ihr bester Freund?","Wer war damals deine beste Freundin oder dein bester Freund?"],
  ["Was haben Sie in den Pausen oder nach der Schule am liebsten gemacht?","Was hast du in den Pausen oder nach der Schule am liebsten gemacht?"],
  ["Gab es einen Streich oder eine lustige Geschichte aus der Schulzeit?","Gab es einen Streich oder eine lustige Geschichte aus deiner Schulzeit?"],
  ["Wie ging die Schulzeit für Sie zu Ende, und wie haben Sie sich dabei gefühlt?","Wie ging die Schulzeit für dich zu Ende, und wie hast du dich dabei gefühlt?"]
 ],
 jugend: [
  ["Wie haben Sie Ihre Jugend verbracht? Was war damals angesagt?","Wie hast du deine Jugend verbracht? Was war damals angesagt?"],
  ["Welche Musik haben Sie als junger Mensch gern gehört?","Welche Musik hast du als junger Mensch gern gehört?"],
  ["Wohin sind Sie mit Ihren Freunden am Wochenende gegangen?","Wohin bist du mit deinen Freunden am Wochenende gegangen?"],
  ["Erinnern Sie sich an Ihre erste große Liebe? Wie haben Sie sich kennengelernt?","Erinnerst du dich an deine erste große Liebe? Wie habt ihr euch kennengelernt?"],
  ["Was durften Sie damals nicht, und haben Sie es trotzdem gemacht?","Was durftest du damals nicht, und hast du es trotzdem gemacht?"],
  ["Was haben Sie sich damals für Ihr späteres Leben erträumt?","Was hast du dir damals für dein späteres Leben erträumt?"],
  ["Gab es eine Reise oder einen Ausflug aus dieser Zeit, den Sie nie vergessen?","Gab es eine Reise oder einen Ausflug aus dieser Zeit, den du nie vergisst?"],
  ["Wann haben Sie sich zum ersten Mal richtig erwachsen gefühlt?","Wann hast du dich zum ersten Mal richtig erwachsen gefühlt?"]
 ],
 beruf: [
  ["Was wollten Sie als Kind einmal werden?","Was wolltest du als Kind einmal werden?"],
  ["Welchen Beruf haben Sie gelernt, und wie kam es dazu?","Welchen Beruf hast du gelernt, und wie kam es dazu?"],
  ["Wie war Ihr erster Arbeitstag?","Wie war dein erster Arbeitstag?"],
  ["Was hat Ihnen an Ihrer Arbeit am meisten Freude gemacht?","Was hat dir an deiner Arbeit am meisten Freude gemacht?"],
  ["Gab es Kolleginnen oder Kollegen, an die Sie gern zurückdenken?","Gab es Kolleginnen oder Kollegen, an die du gern zurückdenkst?"],
  ["Worauf sind Sie in Ihrem Arbeitsleben besonders stolz?","Worauf bist du in deinem Arbeitsleben besonders stolz?"],
  ["Gab es auch schwierige Zeiten im Beruf? Wie sind Sie damit umgegangen?","Gab es auch schwierige Zeiten im Beruf? Wie bist du damit umgegangen?"],
  ["Was würden Sie einem jungen Menschen raten, der heute in Ihrem Beruf anfängt?","Was würdest du einem jungen Menschen raten, der heute in deinem Beruf anfängt?"]
 ],
 familie: [
  ["Wie haben Sie Ihren Partner oder Ihre Partnerin kennengelernt?","Wie hast du deinen Partner oder deine Partnerin kennengelernt?"],
  ["Wie war Ihre Hochzeit oder der Tag, an dem Sie zusammengezogen sind?","Wie war eure Hochzeit oder der Tag, an dem ihr zusammengezogen seid?"],
  ["Wenn Sie Kinder haben: Wie war es, als Ihr erstes Kind zur Welt kam?","Wenn du Kinder hast: Wie war es, als dein erstes Kind zur Welt kam?"],
  ["Wie sah ein typischer Tag in Ihrer Familie aus, als die Kinder klein waren?","Wie sah ein typischer Tag in deiner Familie aus, als die Kinder klein waren?"],
  ["Was haben Sie als Familie am liebsten zusammen unternommen?","Was habt ihr als Familie am liebsten zusammen unternommen?"],
  ["Gibt es eine Familiengeschichte, die immer wieder erzählt wird?","Gibt es eine Familiengeschichte, die immer wieder erzählt wird?"],
  ["Was haben Sie von Ihren Eltern übernommen, und was wollten Sie anders machen?","Was hast du von deinen Eltern übernommen, und was wolltest du anders machen?"],
  ["Was macht Ihre Familie für Sie heute aus?","Was macht deine Familie für dich heute aus?"]
 ],
 heimat: [
  ["Welcher Ort ist für Sie Heimat, und warum?","Welcher Ort ist für dich Heimat, und warum?"],
  ["Beschreiben Sie mir Ihr liebstes Zuhause. Wie sah es dort aus?","Beschreib mir dein liebstes Zuhause. Wie sah es dort aus?"],
  ["Wie oft sind Sie im Leben umgezogen, und welcher Umzug war der wichtigste?","Wie oft bist du im Leben umgezogen, und welcher Umzug war der wichtigste?"],
  ["Gab es einen Lieblingsplatz in Ihrer Umgebung, einen Wald, einen See oder einen Garten?","Gab es einen Lieblingsplatz in deiner Umgebung, einen Wald, einen See oder einen Garten?"],
  ["Wie war die Nachbarschaft? Gab es Menschen, die man nie vergisst?","Wie war die Nachbarschaft? Gab es Menschen, die man nie vergisst?"],
  ["Was hat sich an Ihrem Heimatort im Laufe der Jahre am meisten verändert?","Was hat sich an deinem Heimatort im Laufe der Jahre am meisten verändert?"],
  ["Gibt es ein Gericht oder einen Brauch, der typisch für Ihre Gegend ist?","Gibt es ein Gericht oder einen Brauch, der typisch für deine Gegend ist?"],
  ["Was vermissen Sie von früher, wenn Sie an Ihr Zuhause denken?","Was vermisst du von früher, wenn du an dein Zuhause denkst?"]
 ],
 feste: [
  ["Wie wurde Weihnachten in Ihrer Familie gefeiert?","Wie wurde Weihnachten in deiner Familie gefeiert?"],
  ["Welches Geschenk hat Sie als Kind besonders gefreut?","Welches Geschenk hat dich als Kind besonders gefreut?"],
  ["Wie haben Sie Ihre Geburtstage gefeiert?","Wie hast du deine Geburtstage gefeiert?"],
  ["Gab es Ostern, Kirmes oder andere Feste, auf die Sie sich jedes Jahr gefreut haben?","Gab es Ostern, Kirmes oder andere Feste, auf die du dich jedes Jahr gefreut hast?"],
  ["Welches Familienrezept darf bei einem Fest auf keinen Fall fehlen?","Welches Familienrezept darf bei einem Fest auf keinen Fall fehlen?"],
  ["Gibt es eine Tradition, die Sie bis heute pflegen?","Gibt es eine Tradition, die du bis heute pflegst?"],
  ["Welche Feier ist Ihnen als die schönste in Erinnerung geblieben?","Welche Feier ist dir als die schönste in Erinnerung geblieben?"],
  ["Ist bei einem Fest auch mal etwas schiefgegangen, worüber man heute lacht?","Ist bei einem Fest auch mal etwas schiefgegangen, worüber ihr heute lacht?"]
 ],
 schwer: [
  ["Gab es eine Zeit in Ihrem Leben, die besonders schwer war? Sie erzählen nur, was Sie möchten.","Gab es eine Zeit in deinem Leben, die besonders schwer war? Du erzählst nur, was du möchtest."],
  ["Was oder wer hat Ihnen in dieser Zeit Kraft gegeben?","Was oder wer hat dir in dieser Zeit Kraft gegeben?"],
  ["Gab es einen Abschied, der Ihnen besonders nahegegangen ist?","Gab es einen Abschied, der dir besonders nahegegangen ist?"],
  ["Wie haben Sie sich in schweren Momenten selbst Mut gemacht?","Wie hast du dir in schweren Momenten selbst Mut gemacht?"],
  ["Gab es jemanden, der Ihnen unerwartet geholfen hat?","Gab es jemanden, der dir unerwartet geholfen hat?"],
  ["Was haben Sie aus dieser Zeit für Ihr Leben gelernt?","Was hast du aus dieser Zeit für dein Leben gelernt?"],
  ["Worauf sind Sie stolz, wenn Sie heute auf diese Zeit zurückblicken?","Worauf bist du stolz, wenn du heute auf diese Zeit zurückblickst?"],
  ["Was würden Sie jemandem sagen, der gerade etwas Ähnliches durchmacht?","Was würdest du jemandem sagen, der gerade etwas Ähnliches durchmacht?"]
 ],
 glueck: [
  ["Welcher Tag in Ihrem Leben war einer der glücklichsten?","Welcher Tag in deinem Leben war einer der glücklichsten?"],
  ["Gab es eine Reise, die Sie besonders glücklich gemacht hat?","Gab es eine Reise, die dich besonders glücklich gemacht hat?"],
  ["Welcher Mensch hat Ihnen die schönsten Momente geschenkt?","Welcher Mensch hat dir die schönsten Momente geschenkt?"],
  ["Was bringt Sie bis heute zuverlässig zum Lachen?","Was bringt dich bis heute zuverlässig zum Lachen?"],
  ["Gibt es ein Lied, bei dem Sie sofort an eine schöne Zeit denken?","Gibt es ein Lied, bei dem du sofort an eine schöne Zeit denkst?"],
  ["Welche kleine Alltagsfreude möchten Sie nicht missen?","Welche kleine Alltagsfreude möchtest du nicht missen?"],
  ["Gab es eine Überraschung, die Sie nie vergessen werden?","Gab es eine Überraschung, die du nie vergessen wirst?"],
  ["Wenn Sie einen Tag noch einmal erleben dürften, welcher wäre es?","Wenn du einen Tag noch einmal erleben dürftest, welcher wäre es?"]
 ],
 rat: [
  ["Was ist die wichtigste Lebensweisheit, die Sie weitergeben möchten?","Was ist die wichtigste Lebensweisheit, die du weitergeben möchtest?"],
  ["Was haben Sie über die Liebe gelernt?","Was hast du über die Liebe gelernt?"],
  ["Was ist Ihnen im Leben wirklich wichtig geworden, und was weniger?","Was ist dir im Leben wirklich wichtig geworden, und was weniger?"],
  ["Was würden Sie Ihrem jüngeren Ich gern sagen?","Was würdest du deinem jüngeren Ich gern sagen?"],
  ["Welchen Rat haben Sie selbst einmal bekommen, der Ihnen sehr geholfen hat?","Welchen Rat hast du selbst einmal bekommen, der dir sehr geholfen hat?"],
  ["Was wünschen Sie Ihren Kindern, Enkeln oder den Menschen, die Ihnen nahe sind?","Was wünschst du deinen Kindern, Enkeln oder den Menschen, die dir nahe sind?"],
  ["Wofür sind Sie in Ihrem Leben besonders dankbar?","Wofür bist du in deinem Leben besonders dankbar?"],
  ["Wie möchten Sie, dass man sich an Sie erinnert?","Wie möchtest du, dass man sich an dich erinnert?"]
 ]
};
window.LB_TEXTE = {
 start: ["Schön, dass wir über „{k}“ sprechen. Ich stelle Ihnen in Ruhe ein paar Fragen, und Sie erzählen einfach, was Ihnen einfällt.","Schön, dass wir über „{k}“ sprechen. Ich stelle dir in Ruhe ein paar Fragen, und du erzählst einfach, was dir einfällt."],
 weiter: ["Schön, dass wir bei „{k}“ weitermachen.","Schön, dass wir bei „{k}“ weitermachen."],
 ende: ["Danke, das Kapitel ist jetzt schön gesammelt. Tippen Sie unten auf „Kapitel abschließen“, dann wird daraus ein Text für Ihr Buch.","Danke, das Kapitel ist jetzt schön gesammelt. Tipp unten auf „Kapitel abschließen“, dann wird daraus ein Text für dein Buch."]
};
