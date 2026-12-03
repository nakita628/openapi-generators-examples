import { os } from '@orpc/server'
import * as z from 'zod'
import { BaseIndexResponseSchema, PersonaSchema } from '../components'

export const getPersonas = os
  .route({
    method: 'GET',
    path: '/personas',
    tags: ['Persona'],
    summary: 'Get Personas',
    successDescription: 'The personas',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(20)
        .exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      BaseIndexResponseSchema,
      z.object({ items: z.array(PersonaSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPersonasId = os
  .route({
    method: 'GET',
    path: '/personas/{id}',
    tags: ['Persona'],
    summary: 'Get Persona by id',
    successDescription: 'The Persona',
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      fields: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      expand: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(PersonaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
