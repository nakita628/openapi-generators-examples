import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
    ),
  getPirateTranslate: oc
    .route({
      method: 'GET',
      path: '/pirate/translate',
      tags: ['Translation'],
      description: 'Translate from English to pirate.',
      successDescription: '200  response',
    })
    .input(v.object({ text: v.string() })),
}
