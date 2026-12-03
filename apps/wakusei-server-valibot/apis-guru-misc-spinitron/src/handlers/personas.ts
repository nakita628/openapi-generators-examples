import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      name: v.optional(v.string()),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(
    v.intersect([BaseIndexResponseSchema, v.partial(v.object({ items: v.array(PersonaSchema) }))]),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      fields: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(PersonaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
