const local = (en:string, ru:string, kk:string) => ({en,ru,kk});

export const pythonLessons = [
 {
  id:'P01', title:local('Python · Your first message','Python · Первое сообщение','Python · Алғашқы хабар'),
  body:local(
   'Open Studio → Code → Python. Type the example in main.py and choose Run Python in simulator. Look for Hello! in the output. Change the greeting and run it again.',
   'Открой Студию → Код → Python. Введи пример в main.py и нажми «Запустить Python в симуляторе». Найди Hello! в выводе. Теперь напиши своё имя между кавычками и запусти ещё раз.',
   'Студия → Код → Python таңда. Мысалды main.py файлына жазып, симуляторда іске қос. Нәтижеден Hello! сөзін тап. Тырнақша ішіне атыңды жазып, қайта іске қос.'),
  code:'print("Hello!")',
 },
 {
  id:'P02', title:local('Python · Drive and turn','Python · Поехали и повернули','Python · Жүру және бұрылу'),
  body:local(
   'Run this in the simulator. forward() starts the wheels. wait_ms(500) lets the robot move for half a second. right() turns it right. stop() stops both wheels. Try backward() for reverse or left() for a left turn. Add the new command to the import line first.',
   'Запусти пример в симуляторе. forward() включает колёса. wait_ms(500) даёт роботу полсекунды на движение. right() поворачивает его вправо, а stop() останавливает оба колеса. Попробуй задний ход backward() или поворот влево left(). Сначала добавь имя новой команды в строку import.',
   'Мысалды симуляторда іске қос. forward() дөңгелектерді жүргізеді. wait_ms(500) роботқа жарты секунд жүруге уақыт береді. right() оңға бұрады, stop() тоқтатады. Артқа жүру үшін backward(), солға бұрылу үшін left() қолданып көр. Алдымен жаңа пәрменді import жолына қос.'),
  code:'from jective_robot import forward, wait_ms, right, stop\n\nforward()\nwait_ms(500)\nright()\nwait_ms(300)\nstop()',
 },
 {
  id:'P03', title:local('Python · Wheels, light and clock','Python · Колёса, огонёк и часы','Python · Дөңгелектер, шам және сағат'),
  body:local(
   'drive(40, 40) sets the left and right wheel speeds. Use numbers from −100 to 100. Try 20 for the first wheel and watch the path bend. led(True) turns the light on and led(False) turns it off. time_ms() tells how many milliseconds have passed in the simulator.',
   'У drive(40, 40) первое число задаёт скорость левого колеса, второе — правого. Выбирай числа от −100 до 100. Поставь 20 вместо первого числа и посмотри, куда свернёт робот. led(True) зажигает огонёк, led(False) гасит его. time_ms() показывает, сколько миллисекунд прошло в симуляторе.',
   'drive(40, 40) сол және оң дөңгелектің жылдамдығын береді. −100 бен 100 арасында сан таңда. Бірінші санды 20 деп өзгертіп, роботтың жолын бақыла. led(True) шамды жағады, led(False) сөндіреді. time_ms() симуляторда өткен уақытты миллисекундпен көрсетеді.'),
  code:'from jective_robot import drive, led, wait_ms, stop, time_ms\n\nled(True)\ndrive(40, 40)\nwait_ms(500)\nstop()\nled(False)\nprint(time_ms())',
 },
 {
  id:'P04', title:local('Python · Ask the sensors','Python · Спросим у датчиков','Python · Датчиктерден сұрайық'),
  body:local(
   'In the simulator, distance() measures the distance ahead. None means there is no reading. line_left() and line_right() read the line sensors under each side. button() gives True when the button is pressed. Move the robot closer to a wall in the world and compare the readings.',
   'В симуляторе distance() измеряет расстояние впереди. Если видишь None, показания нет. line_left() и line_right() читают левый и правый датчики линии под роботом. button() возвращает True, когда кнопка нажата. Поставь робота ближе к стене и сравни показания.',
   'Симуляторда distance() алдағы қашықтықты өлшейді. None көрсетілсе, өлшем жоқ. line_left() және line_right() робот астындағы сол және оң сызық датчиктерін оқиды. Батырма басылса, button() True мәнін береді. Роботты қабырғаға жақындатып, нәтижені салыстыр.'),
  code:'from jective_robot import distance, line_left, line_right, button\n\nprint(distance())\nprint(line_left(), line_right())\nprint(button())',
 },
 {
  id:'P05', title:local('Python · A helper file','Python · Файл-помощник','Python · Көмекші файл'),
  body:local(
   'Press + next to main.py. Name the file helper and press Enter. In helper.py type message = "Hello!". Open main.py and enter the two lines below. Run in the simulator to read the message from the other file. To remove a helper, select its tab and press ×.',
   'Нажми + рядом с main.py. Введи имя helper и нажми Enter. В файле helper.py напиши message = "Привет!". Вернись в main.py и введи две строки из примера. Запусти симулятор: он покажет приветствие из второго файла. Чтобы удалить файл-помощник, открой его вкладку и нажми ×.',
   'main.py жанындағы + батырмасын бас. helper деп жазып, Enter бас. helper.py файлына message = "Сәлем!" деп жаз. main.py файлына оралып, төмендегі екі жолды енгіз. Симулятор екінші файлдағы сәлемді көрсетеді. Көмекші файлды өшіру үшін оның қойындысын ашып, × бас.'),
  code:'from helper import message\nprint(message)',
 },
];
