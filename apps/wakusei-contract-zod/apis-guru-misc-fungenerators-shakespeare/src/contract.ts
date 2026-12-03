import { oc } from '@orpc/contract'
import * as z from 'zod'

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
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        type: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        variation: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ text: z.string() })),
}
