import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getShakespeareGenerateInsult: oc
    .route({
      method: 'GET',
      path: '/shakespeare/generate/insult',
      tags: ['Generation'],
      description: 'Generate random Shakespeare style insults.',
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
  getShakespeareGenerateLoremIpsum: oc
    .route({
      method: 'GET',
      path: '/shakespeare/generate/lorem-ipsum',
      tags: ['Generation'],
      description: 'Generate Shakespeare lorem ipsum.',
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
  getShakespeareGenerateName: oc
    .route({
      method: 'GET',
      path: '/shakespeare/generate/name',
      tags: ['Generation'],
      description: 'Generate random Shakespearen names.',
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
  getShakespeareQuote: oc.route({
    method: 'GET',
    path: '/shakespeare/quote',
    tags: ['Works'],
    description: 'Get a random Shakespeare quote.',
    successDescription: '200  response',
  }),
  getShakespeareTranslate: oc
    .route({
      method: 'GET',
      path: '/shakespeare/translate',
      tags: ['Translation'],
      description: 'Translate from English to Shakespeare English.',
      successDescription: '200  response',
    })
    .input(type({ text: type('string') })),
}
