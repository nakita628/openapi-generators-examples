import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      _links: v.optional(
        v.partial(
          v.object({
            groundhog: v.object({ href: v.string() }),
            groundhogs: v.object({ href: v.string() }),
            predictions: v.object({ href: v.string() }),
            self: v.object({ href: v.string() }),
            spec: v.object({ href: v.string() }),
          }),
        ),
      ),
      message: v.string(),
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
    v.object({
      country: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Canada or USA'] }))),
      isGroundhog: v.optional(v.picklist(['1', '0', 'true', 'false'])),
    }),
  )
  .output(v.partial(v.object({ groundhogs: v.array(GroundhogSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1GroundhogsSlug = os
  .route({
    method: 'GET',
    path: '/api/v1/groundhogs/{slug}',
    tags: ['groundhogs'],
    summary: 'Get a groundhog by slug',
    description: 'Returns a prognosticating animal and its known predictions.',
  })
  .input(v.object({ slug: v.string() }))
  .output(v.partial(v.object({ groundhog: GroundhogSchema })))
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
    v.object({
      year: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1886 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1886),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ predictions: v.array(PredictionSchema) })))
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
