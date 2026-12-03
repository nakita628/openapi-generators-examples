import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getNumbersBase: oc
    .route({
      method: 'GET',
      path: '/numbers/base',
      tags: ['Base Conversion'],
      description: 'Convert a given number from one base to another base',
      successDescription: '200 success response',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getNumbersBaseBinary: oc
    .route({
      method: 'GET',
      path: '/numbers/base/binary',
      tags: ['Base Conversion'],
      description: 'Convert a given number to binary',
      successDescription: '200 success response',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersBaseHex: oc
    .route({
      method: 'GET',
      path: '/numbers/base/hex',
      tags: ['Base Conversion'],
      description: 'Convert a given number to hexadecimal',
      successDescription: '200 success response',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersBaseOctal: oc
    .route({
      method: 'GET',
      path: '/numbers/base/octal',
      tags: ['Base Conversion'],
      description: 'Convert a given number to octal',
      successDescription: '200 success response',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersCardinal: oc
    .route({
      method: 'GET',
      path: '/numbers/cardinal',
      tags: ['Spell'],
      description: 'Get the cardinal of the given number',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
  getNumbersCurrency: oc
    .route({
      method: 'GET',
      path: '/numbers/currency',
      tags: ['Spell'],
      description: 'Spells out the number as a currency',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        language: z.string().exactOptional(),
      }),
    ),
  getNumbersFact: oc
    .route({
      method: 'GET',
      path: '/numbers/fact',
      tags: ['Number Facts'],
      description: 'Get a random fact about a number',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
  getNumbersIsCube: oc
    .route({
      method: 'GET',
      path: '/numbers/is-cube',
      tags: ['Number Checks'],
      description: 'Checks whether a given number is a cube number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersIsPalindrome: oc
    .route({
      method: 'GET',
      path: '/numbers/is-palindrome',
      tags: ['Number Checks'],
      description: 'Checks whether a given number is a palindrome number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersIsSquare: oc
    .route({
      method: 'GET',
      path: '/numbers/is-square',
      tags: ['Number Checks'],
      description: 'Checks whether a given number is a square number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersIsTriangle: oc
    .route({
      method: 'GET',
      path: '/numbers/is-triangle',
      tags: ['Number Checks'],
      description: 'Checks whether a given number is a triangle number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersNod: oc.route({
    method: 'GET',
    path: '/numbers/nod',
    tags: ['Number of the day'],
    description: 'Get the number of the day for current day',
    successDescription: '200 Success response',
  }),
  getNumbersNumeralChinese: oc
    .route({
      method: 'GET',
      path: '/numbers/numeral/chinese',
      tags: ['Number Systems Conversion'],
      description: 'Convert base 10 representation of a given number to chinese numeral.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersNumeralEgyptian: oc
    .route({
      method: 'GET',
      path: '/numbers/numeral/egyptian',
      tags: ['Number Systems Conversion'],
      description: 'Convert base 10 representation of a given number to egyptian numeral.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersNumeralRoman: oc
    .route({
      method: 'GET',
      path: '/numbers/numeral/roman',
      tags: ['Number Systems Conversion'],
      description: 'Convert base 10 representation of a given number to roman numeral.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersOrdinal: oc
    .route({
      method: 'GET',
      path: '/numbers/ordinal',
      tags: ['Spell'],
      description: 'Get the ordinal of the given number',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersPi: oc
    .route({
      method: 'GET',
      path: '/numbers/pi',
      tags: ['PI'],
      description: 'Get digits of pi (Ï€)',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        from: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        to: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersPrimeFactors: oc
    .route({
      method: 'GET',
      path: '/numbers/prime/factors',
      tags: ['Prime'],
      description: 'Get the prime factors of a given number.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersPrimeIsFermatPrime: oc
    .route({
      method: 'GET',
      path: '/numbers/prime/is-fermat-prime',
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known fermat prime number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersPrimeIsFibonacciPrime: oc
    .route({
      method: 'GET',
      path: '/numbers/prime/is-fibonacci-prime',
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known fibonacci prime number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersPrimeIsMersennePrime: oc
    .route({
      method: 'GET',
      path: '/numbers/prime/is-mersenne-prime',
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known mersenne prime number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersPrimeIsPartitionPrime: oc
    .route({
      method: 'GET',
      path: '/numbers/prime/is-partition-prime',
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known partition prime number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersPrimeIsPellPrime: oc
    .route({
      method: 'GET',
      path: '/numbers/prime/is-pell-prime',
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known pell prime number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersPrimeIsPerfect: oc
    .route({
      method: 'GET',
      path: '/numbers/prime/is-perfect',
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a perfect number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersPrimeIsPrime: oc
    .route({
      method: 'GET',
      path: '/numbers/prime/is-prime',
      tags: ['Prime', 'Number Checks'],
      description: 'Checks whether a given number is a known prime number or not.',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        number: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
  getNumbersRandom: oc
    .route({
      method: 'GET',
      path: '/numbers/random',
      tags: ['Number Generation'],
      description: 'Generate random number(s)',
      successDescription: '200 Success response',
    })
    .input(
      z.object({
        min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        max: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
}
