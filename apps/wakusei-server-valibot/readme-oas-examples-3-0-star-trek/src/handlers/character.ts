import { os } from '@orpc/server'
import * as v from 'valibot'
import { CharacterBaseResponseSchema, CharacterFullResponseSchema } from '../components'

export const getCharacter = os
  .route({
    method: 'GET',
    path: '/character',
    tags: ['Character'],
    description: 'Retrival of a single character',
  })
  .input(v.object({ uid: v.string(), apiKey: v.optional(v.string()) }))
  .output(CharacterFullResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCharacterSearch = os
  .route({
    method: 'GET',
    path: '/character/search',
    tags: ['Character'],
    description: 'Pagination over characters',
  })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(CharacterBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCharacterSearch = os
  .route({
    method: 'POST',
    path: '/character/search',
    tags: ['Character'],
    description: 'Searching characters',
  })
  .input(
    v.object({
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      pageSize: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort: v.optional(v.string()),
      apiKey: v.optional(v.string()),
    }),
  )
  .output(CharacterBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
