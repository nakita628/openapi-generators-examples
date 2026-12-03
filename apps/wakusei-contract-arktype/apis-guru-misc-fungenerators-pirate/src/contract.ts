import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getPirateGenerateInsult: oc
    .route({
      method: 'GET',
      path: '/pirate/generate/insult',
      tags: ['Generation'],
      description: 'Generate random pirate insults.',
      successDescription: '200  response',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getPirateGenerateLoremIpsum: oc
    .route({
      method: 'GET',
      path: '/pirate/generate/lorem-ipsum',
      tags: ['Generation'],
      description: 'Generate pirate lorem ipsum.',
      successDescription: '200  response',
    })
    .input(
      type({
        'type?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getPirateGenerateName: oc
    .route({
      method: 'GET',
      path: '/pirate/generate/name',
      tags: ['Generation'],
      description: 'Generate random pirate names.',
      successDescription: '200  response',
    })
    .input(
      type({
        'variation?': type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getPirateTranslate: oc
    .route({
      method: 'GET',
      path: '/pirate/translate',
      tags: ['Translation'],
      description: 'Translate from English to pirate.',
      successDescription: '200  response',
    })
    .input(type({ text: type('string') })),
}
