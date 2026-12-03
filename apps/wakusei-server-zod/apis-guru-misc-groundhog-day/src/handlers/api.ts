import { os } from '@orpc/server'
import * as z from 'zod'
import { GroundhogSchema, PredictionSchema } from '../components'

export const getApiV1 = os
  .route({
    method: 'GET',
    path: '/api/v1',
    tags: ['info'],
    summary: 'Root',
    description: 'Returns a welcome message.',
  })
  .output(
    z.object({
      _links: z
        .object({
          groundhog: z.object({ href: z.string() }).exactOptional(),
          groundhogs: z.object({ href: z.string() }).exactOptional(),
          predictions: z.object({ href: z.string() }).exactOptional(),
          self: z.object({ href: z.string() }).exactOptional(),
          spec: z.object({ href: z.string() }).exactOptional(),
        })
        .exactOptional(),
      message: z.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Groundhogs = os
  .route({
    method: 'GET',
    path: '/api/v1/groundhogs',
    tags: ['groundhogs'],
    summary: 'Get all groundhogs',
    description: 'Returns all prognosticating animals with their known predictions.',
  })
  .input(
    z.object({
      country: z
        .string()
        .meta({ examples: ['Canada or USA'] })
        .exactOptional(),
      isGroundhog: z.enum(['1', '0', 'true', 'false']).exactOptional(),
    }),
  )
  .output(z.object({ groundhogs: z.array(GroundhogSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroundhogsSlug = os
  .route({
    method: 'GET',
    path: '/api/v1/groundhogs/{slug}',
    tags: ['groundhogs'],
    summary: 'Get a groundhog by slug',
    description: 'Returns a prognosticating animal and its known predictions.',
  })
  .input(z.object({ slug: z.string() }))
  .output(z.object({ groundhog: GroundhogSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Predictions = os
  .route({
    method: 'GET',
    path: '/api/v1/predictions',
    tags: ['predictions'],
    summary: 'Get predictions for a given year',
    description: 'Get all predictions for a given year.',
  })
  .input(
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1886),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ predictions: z.array(PredictionSchema).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Spec = os
  .route({
    method: 'GET',
    path: '/api/v1/spec',
    tags: ['info'],
    summary: 'Get JSON schema',
    description: 'Gets the schema for the JSON API as a yaml file.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
