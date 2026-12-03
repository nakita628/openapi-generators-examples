import { os } from '@orpc/server'
import * as z from 'zod'
import { CharacterBaseResponseSchema, CharacterFullResponseSchema } from '../components'

export const getCharacter = os
  .route({
    method: 'GET',
    path: '/character',
    tags: ['Character'],
    description: 'Retrival of a single character',
  })
  .input(z.object({ uid: z.string(), apiKey: z.string().exactOptional() }))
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      apiKey: z.string().exactOptional(),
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
    z.object({
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort: z.string().exactOptional(),
      apiKey: z.string().exactOptional(),
    }),
  )
  .output(CharacterBaseResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
