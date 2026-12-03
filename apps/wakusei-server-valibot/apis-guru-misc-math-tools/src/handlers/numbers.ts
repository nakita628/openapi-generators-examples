import { os } from '@orpc/server'
import * as v from 'valibot'

export const getNumbersBase = os
  .route({
    method: 'GET',
    path: '/numbers/base',
    tags: ['Base Conversion'],
    description: 'Convert a given number from one base to another base',
    successDescription: '200 success response',
  })
  .input(
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      to: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersBaseBinary = os
  .route({
    method: 'GET',
    path: '/numbers/base/binary',
    tags: ['Base Conversion'],
    description: 'Convert a given number to binary',
    successDescription: '200 success response',
  })
  .input(
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersBaseHex = os
  .route({
    method: 'GET',
    path: '/numbers/base/hex',
    tags: ['Base Conversion'],
    description: 'Convert a given number to hexadecimal',
    successDescription: '200 success response',
  })
  .input(
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersBaseOctal = os
  .route({
    method: 'GET',
    path: '/numbers/base/octal',
    tags: ['Base Conversion'],
    description: 'Convert a given number to octal',
    successDescription: '200 success response',
  })
  .input(
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersCardinal = os
  .route({
    method: 'GET',
    path: '/numbers/cardinal',
    tags: ['Spell'],
    description: 'Get the cardinal of the given number',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      language: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersCurrency = os
  .route({
    method: 'GET',
    path: '/numbers/currency',
    tags: ['Spell'],
    description: 'Spells out the number as a currency',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      language: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersFact = os
  .route({
    method: 'GET',
    path: '/numbers/fact',
    tags: ['Number Facts'],
    description: 'Get a random fact about a number',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersIsCube = os
  .route({
    method: 'GET',
    path: '/numbers/is-cube',
    tags: ['Number Checks'],
    description: 'Checks whether a given number is a cube number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersIsPalindrome = os
  .route({
    method: 'GET',
    path: '/numbers/is-palindrome',
    tags: ['Number Checks'],
    description: 'Checks whether a given number is a palindrome number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersIsSquare = os
  .route({
    method: 'GET',
    path: '/numbers/is-square',
    tags: ['Number Checks'],
    description: 'Checks whether a given number is a square number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersIsTriangle = os
  .route({
    method: 'GET',
    path: '/numbers/is-triangle',
    tags: ['Number Checks'],
    description: 'Checks whether a given number is a triangle number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersNod = os
  .route({
    method: 'GET',
    path: '/numbers/nod',
    tags: ['Number of the day'],
    description: 'Get the number of the day for current day',
    successDescription: '200 Success response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersNumeralChinese = os
  .route({
    method: 'GET',
    path: '/numbers/numeral/chinese',
    tags: ['Number Systems Conversion'],
    description: 'Convert base 10 representation of a given number to chinese numeral.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersNumeralEgyptian = os
  .route({
    method: 'GET',
    path: '/numbers/numeral/egyptian',
    tags: ['Number Systems Conversion'],
    description: 'Convert base 10 representation of a given number to egyptian numeral.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersNumeralRoman = os
  .route({
    method: 'GET',
    path: '/numbers/numeral/roman',
    tags: ['Number Systems Conversion'],
    description: 'Convert base 10 representation of a given number to roman numeral.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersOrdinal = os
  .route({
    method: 'GET',
    path: '/numbers/ordinal',
    tags: ['Spell'],
    description: 'Get the ordinal of the given number',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersPi = os
  .route({
    method: 'GET',
    path: '/numbers/pi',
    tags: ['PI'],
    description: 'Get digits of pi (Ï€)',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      from: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      to: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersPrimeFactors = os
  .route({
    method: 'GET',
    path: '/numbers/prime/factors',
    tags: ['Prime'],
    description: 'Get the prime factors of a given number.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersPrimeIsFermatPrime = os
  .route({
    method: 'GET',
    path: '/numbers/prime/is-fermat-prime',
    tags: ['Prime', 'Number Checks'],
    description: 'Checks whether a given number is a known fermat prime number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersPrimeIsFibonacciPrime = os
  .route({
    method: 'GET',
    path: '/numbers/prime/is-fibonacci-prime',
    tags: ['Prime', 'Number Checks'],
    description: 'Checks whether a given number is a known fibonacci prime number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersPrimeIsMersennePrime = os
  .route({
    method: 'GET',
    path: '/numbers/prime/is-mersenne-prime',
    tags: ['Prime', 'Number Checks'],
    description: 'Checks whether a given number is a known mersenne prime number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersPrimeIsPartitionPrime = os
  .route({
    method: 'GET',
    path: '/numbers/prime/is-partition-prime',
    tags: ['Prime', 'Number Checks'],
    description: 'Checks whether a given number is a known partition prime number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersPrimeIsPellPrime = os
  .route({
    method: 'GET',
    path: '/numbers/prime/is-pell-prime',
    tags: ['Prime', 'Number Checks'],
    description: 'Checks whether a given number is a known pell prime number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersPrimeIsPerfect = os
  .route({
    method: 'GET',
    path: '/numbers/prime/is-perfect',
    tags: ['Prime', 'Number Checks'],
    description: 'Checks whether a given number is a perfect number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersPrimeIsPrime = os
  .route({
    method: 'GET',
    path: '/numbers/prime/is-prime',
    tags: ['Prime', 'Number Checks'],
    description: 'Checks whether a given number is a known prime number or not.',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      number: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getNumbersRandom = os
  .route({
    method: 'GET',
    path: '/numbers/random',
    tags: ['Number Generation'],
    description: 'Generate random number(s)',
    successDescription: '200 Success response',
  })
  .input(
    v.object({
      min: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      max: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
