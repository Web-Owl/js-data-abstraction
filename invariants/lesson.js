const num = makeRational(numer, denom)
numer === getNumer(num) // true
denom === getDenom(num) // true

// Или с учётом нормализации
// numer / denom === getNumer(num) / getDenom(num);

const num1 = makeRational(2, 4)
const num2 = makeRational(8, 16)

console.log(num1 === num2) // false


const num = makeRational(10, 20)
getNumer(num) // 1
getDenom(num) // 2


// Обход конструктора

// Эти данные не нормализованы, потому что не использовался конструктор
const num = { numer: 10, denom: 20 }

// Возвращается не то, что должно (ожидается нормализованный возврат):
getNumer(num) // 10
getDenom(num) // 20

// Прямая модификация

const num = makeRational(10, 20)
// тут не может быть нормализации, так как прямое изменение
num.numer = 40

getNumer(num) // 40
getDenom(num) // 2