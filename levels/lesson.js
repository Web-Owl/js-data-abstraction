const num = makeRational(1, 2) // создали рациональное число "одна вторая"
const numer = getNumer(num) // 1
const denom = getDenom(num) // 2

// ###

const makeRational = (numer, denom) => `${numer}/${denom}`

const getNumer = rational => rational.split('/')[0]

const getDenom = rational => rational.split('/')[1]

console.log(makeRational(10, 3)) // => 10/3

// ###

// { numer: 2, denom: 3 }

const mul = (rational1, rational2) => {
  return {
    numer: rational1['numer'] * rational2['numer'],
    denom: rational1['denom'] * rational2['denom'],
  }
}

// ###

const mul = (rational1, rational2) => {
  return makeRational(
    getNumer(rational1) * getNumer(rational2),
    getDenom(rational1) * getDenom(rational2),
  )
}

// ###

const f = (rational1, rational2) => {
  const rational3 = sum(rational1, rational2)
  const denom = getDenom(rational3)
  const numer = getNumer(rational3)
  console.log(`Denom: ${denom}`)
  console.log(`Numer: ${numer}`)
}