import { os } from '@orpc/server'
import * as v from 'valibot'

export const getShakespeareGenerateInsult = os
  .route({
    method: 'GET',
    path: '/shakespeare/generate/insult',
    tags: ['Generation'],
    description: 'Generate random Shakespeare style insults.',
    successDescription: '200  response',
  })
  .input(
    v.object({
      limit: v.optional(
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

export const getShakespeareGenerateLoremIpsum = os
  .route({
    method: 'GET',
    path: '/shakespeare/generate/lorem-ipsum',
    tags: ['Generation'],
    description: 'Generate Shakespeare lorem ipsum.',
    successDescription: '200  response',
  })
  .input(
    v.object({
      type: v.optional(v.string()),
      limit: v.optional(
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

export const getShakespeareGenerateName = os
  .route({
    method: 'GET',
    path: '/shakespeare/generate/name',
    tags: ['Generation'],
    description: 'Generate random Shakespearen names.',
    successDescription: '200  response',
  })
  .input(
    v.object({
      variation: v.optional(v.string()),
      limit: v.optional(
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

export const getShakespeareQuote = os
  .route({
    method: 'GET',
    path: '/shakespeare/quote',
    tags: ['Works'],
    description: 'Get a random Shakespeare quote.',
    successDescription: '200  response',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getShakespeareTranslate = os
  .route({
    method: 'GET',
    path: '/shakespeare/translate',
    tags: ['Translation'],
    description: 'Translate from English to Shakespeare English.',
    successDescription: '200  response',
  })
  .input(v.object({ text: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
