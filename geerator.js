let aktualnyTryb = "absurd";
let blokada = false;

function wybierzTryb(tryb, btn){
    aktualnyTryb = tryb;
    const przyciski = document.querySelectorAll('#panel-trybow button');
    przyciski.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
}

const teorie = {
  absurd: [
    "Dima z Cieszkowa przejął kontrolę nad twoim DC w Tiktoku i to ma sens.",
    "Pamela Pamperson cię znajdzie...",
    "Formalnie jest jeszcze czas...",
    "Kosmici oglądają TikToka i sterują twoimi myślami.",
    "Lodówki podsłuchują rozmowy o jedzeniu i nikt nie rozumie.",
    "Twoja babcia jest agentem FBI od lat i nikt o tym nie wie.",
    "Ptaki są dronami wysłanymi przez Iluminatów i nikt nie pyta.",
    "Mikrofalówka w kuchni otwiera portal do alternatywnej rzeczywistości.",
    "Koty rządzą światem w sekrecie, a ludzie myślą, że to zabawa.",
    "5G w twoim telefonie śledzi ile razy mrugniesz i to ma sens.",
    "Rząd USA zatrudnił losowego admina z Discorda do testowania teorii chaosu.",
    "Sąsiad z 3 piętra jest odpowiedzialny za zmiany pogody w mieście.",
    "Twoje skarpetki komunikują się z obcymi i to ma sens.",
    "Koleś z autobusu jest odpowiedzialny za prędkość światła i nikt nie pyta.",
    "Księżyc jest projekcją z tajnej fabryki i nikt tego nie rozumie.",
    "Zamrażarki rządzą światem i wybierają prezydentów w tajnym głosowaniu.",
    "Twoje łóżko wysyła raporty do tajnych organizacji co noc.",
    "Dźwięk kroków w nocy jest sygnałem dla ukrytych cywilizacji.",
    "Twoja roślina patrzy na ciebie dziwnym wzrokiem i to ma sens.",
    "Kiedy kichasz, ktoś w Rosji zapisuje twoje myśli.",
    "Książki w bibliotece zmieniają treść, żeby zmylić społeczeństwo.",
    "Twoja kawa rano jest testem na odporność na kontrolę umysłu.",
    "Rząd używa pingwinów do tajnych operacji w Antarktydzie.",
    "Twój pilot od telewizora potajemnie rejestruje twoje reakcje.",
    "Twoje lustro czasem odwraca rzeczywistość, a nikt ci nie mówi.",
    "Każda reklama chipsów jest częścią eksperymentu psychologicznego.",
    "Twoja kanapa ma wbudowane mikrofony, a kot o tym wie.",
    "Ściany w twoim domu czasem rozmawiają między sobą o tobie.",
    "Twoje myśli są kopiowane do tajnego serwera na Marsie.",
    "Google kontroluje twoje sny i nie jesteś tego świadomy.",
    "Rząd USA testuje teleportację za pomocą tostera w kuchni.",
    "Twoja szczoteczka do zębów przesyła raporty do obcych cywilizacji."
  ],
  realistyczny: [
    "Kiedy Bóg stworzył ziemię, Maryla już obchodziła swojego sylwestra z TVP.",
    "Algorytmy TikToka wiedzą więcej o tobie niż twoja mama i to się powtarza.",
    "Banki wysyłają memy, żeby sprawdzać twoją reakcję na inflację i nikt nie mówi.",
    "Szkoły wprowadzają nowe zasady, żeby testować cierpliwość ludzi i większość tego nie zauważa.",
    "Media kontrolują twoje myśli poprzez prognozę pogody i to się powtarza.",
    "Wielkie korporacje puszczają w sieci koty tylko po to, żeby badać reakcje społeczne.",
    "Twój smartfon wie, kiedy się budzisz, zanim otworzysz oczy i większość tego nie zauważa.",
    "Eksperci twierdzą, że kawa z rana jest testem odporności na system i nikt o tym nie mówi.",
    "Rząd kontroluje kolejki w sklepach, żeby badać cierpliwość obywateli i to się powtarza.",
    "Twoje zamówienie z Uber Eats jest częścią eksperymentu społecznego i nikt o tym nie mówi."
  ],
  creepy: [
    "Niektórzy ludzie w twoim klasie nie są prawdziwi i to dopiero początek.",
    "Twoja lampa mruga, żeby ci coś powiedzieć i nie jesteś bezpieczny.",
    "Świat resetuje się co kilka dni i nikt ci nie pomoże.",
    "Cienie twoich sąsiadów chodzą same, i to dopiero początek.",
    "Kiedy zamykasz oczy, ktoś nadal patrzy i nie jesteś bezpieczny.",
    "Twój dźwięk powiadomień ma ukryte przesłanie, którego nie rozumiesz.",
    "Niektóre drzwi w twoim domu otwierają się same i to dopiero początek.",
    "Twoja roślina patrzy na ciebie dziwnym wzrokiem i nie jesteś bezpieczny.",
    "Telewizor pokazuje rzeczy, których nie pamiętasz, i to dopiero początek.",
    "Znaki drogowe w nocy zmieniają treść, a nikt ci nie pomoże."
  ],
  narracyjne: [
    "Słyszałem, że rudy się nie dostał.",
    "Kolega mówił, że w jego bloku duchy grają w karty i coś jest na rzeczy.",
    "Opowiadano, że dzieci z podwórka widzą zombie na boisku i ludzie to widzą.",
    "Słyszałem, że w lesie pojawiają się ludzie w kapeluszach i coś jest na rzeczy.",
    "Opowiadano, że w muzeum obrazy czasem mrugają i coś jest na rzeczy.",
    "Słyszałem, że autobus kursuje do innego wymiaru i ludzie to widzą.",
    "Kolega mówił, że stary sklep zmienia produkty w nocy i coś jest na rzeczy.",
    "Opowiadano, że w okolicy ktoś zostawia buty w dziwnych miejscach i ludzie to widzą.",
    "Słyszałem, że niektóre stare drzwi prowadzą do sali, której nie ma i coś jest na rzeczy."
  ]
};

function zrob_teorie(){
    if(blokada) return;
    blokada = true;

    const trybTeorie = teorie[aktualnyTryb];
    const tekst = trybTeorie[Math.floor(Math.random() * trybTeorie.length)];

    pisz_tekst(tekst);
}

function pisz_tekst(tekst){
    let i = 0;
    const speed = 40;
    const element = document.getElementById("gotowateoria");
    element.textContent = "";

    function pisanie(){
        if(i < tekst.length){
            element.textContent += tekst.charAt(i);
            i++;
            setTimeout(pisanie, speed);
        } else {
            blokada = false;
        }
    }

    pisanie();
}