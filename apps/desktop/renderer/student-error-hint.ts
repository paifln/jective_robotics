import type {Locale} from './locale';

type Hint = [RegExp, string, string, string];
const hints: Hint[] = [
 [/SyntaxError:.*was never closed/, 'Find the opening bracket and add its matching closing bracket.', 'Найди открытую скобку и добавь ей пару. Например, print("Привет") заканчивается на ).', 'Ашылған жақшаны тауып, оған сәйкес жабылатын жақша қос.'],
 [/IndentationError|TabError/, 'Check the spaces at the start of the line. Inside an if or a loop, start with four spaces.', 'Проверь начало строки. Внутри условия или цикла отступи на четыре пробела.', 'Жол басындағы шегіністі тексер. Шарттың немесе циклдің ішіне төрт бос орын қой.'],
 [/SyntaxError: expected ':'/, 'Add a colon at the end of the highlighted line.', 'Добавь двоеточие в конце указанной строки.', 'Көрсетілген жолдың соңына қос нүкте қой.'],
 [/unterminated string literal/, 'Put matching quotes around the text.', 'Поставь одинаковые кавычки в начале и в конце текста.', 'Мәтіннің басы мен соңына бірдей тырнақша қой.'],
 [/NameError:|was not declared in this scope/, 'Check the spelling of the name. Define it before using it.', 'Проверь имя по буквам. Дай ему значение до строки, где используешь его впервые.', 'Атаудың жазылуын тексер. Оны қолданар алдында анықта.'],
 [/error: expected [‘'];[’']/, 'Check the end of the previous statement. Add a semicolon there.', 'Проверь конец предыдущей команды. Поставь там точку с запятой.', 'Алдыңғы пәрменнің соңын тексер. Соңына нүктелі үтір қой.'],
 [/SerialException:.*could not open port|PORT_NOT_FOUND/, 'Connect the board by USB, refresh the ports and choose your board’s port.', 'Подключи плату по USB. Нажми «Обновить порты» и выбери порт платы.', 'Тақшаны USB арқылы қос. Порттарды жаңартып, тақшаның портын таңда.'],
 [/ModuleNotFoundError:/, 'Check the name after import. If it is your helper file, check its tab name too.', 'Проверь имя в строке import. Если это твой файл-помощник, сравни имя с названием его вкладки.', 'import жолындағы атауды тексер. Көмекші файл болса, қойындыдағы атаумен салыстыр.'],
 [/ZeroDivisionError:/, 'Check the number you divide by. Try a number other than zero.', 'Посмотри, на какое число ты делишь. Попробуй число больше нуля.', 'Бөлгішті тексер. Нөлден басқа санды қолданып көр.'],
];
export function studentErrorHint(message:string, locale:Locale){
 const hint=hints.find(([pattern])=>pattern.test(message));
 return hint?.[locale==='ru'?2:locale==='kk'?3:1];
}
