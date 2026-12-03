import { os } from '@orpc/server'
import * as z from 'zod'

export const getPirateGenerateInsult = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPirateGenerateLoremIpsum = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPirateGenerateName = os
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPirateTranslate = os
  .route({
    method: 'GET',
    path: '/pirate/translate',
    tags: ['Translation'],
    description: 'Translate from English to pirate.',
    successDescription: '200  response',
  })
  .input(z.object({ text: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
