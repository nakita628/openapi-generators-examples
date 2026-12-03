import { oc } from '@orpc/contract'
import * as z from 'zod'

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
  getPirateGenerateLoremIpsum: oc
    .route({
      method: 'GET',
      path: '/pirate/generate/lorem-ipsum',
      tags: ['Generation'],
      description: 'Generate pirate lorem ipsum.',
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
  getPirateGenerateName: oc
    .route({
      method: 'GET',
      path: '/pirate/generate/name',
      tags: ['Generation'],
      description: 'Generate random pirate names.',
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
  getPirateTranslate: oc
    .route({
      method: 'GET',
      path: '/pirate/translate',
      tags: ['Translation'],
      description: 'Translate from English to pirate.',
      successDescription: '200  response',
    })
    .input(z.object({ text: z.string() })),
}
