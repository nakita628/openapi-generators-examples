import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDataV1Availability = os
  .route({
    method: 'GET',
    path: '/data/v1/availability/',
    summary: 'Find all available data for some entities',
  })
  .input(v.object({ entity_id: v.string(), app_token: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataV1ConstraintVariable = os
  .route({
    method: 'GET',
    path: '/data/v1/constraint/{variable}',
    summary: 'Get constraint permutations for entities',
  })
  .input(
    v.object({
      variable: v.string(),
      entity_id: v.string(),
      constraint: v.string(),
      app_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataV1MapNew = os
  .route({ method: 'GET', path: '/data/v1/map/new', summary: 'Create a map' })
  .input(
    v.object({
      variable: v.string(),
      entity_id: v.string(),
      constraint: v.optional(v.string()),
      app_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataV1Values = os
  .route({ method: 'GET', path: '/data/v1/values', summary: 'Get values for variables' })
  .input(
    v.object({
      variable: v.string(),
      entity_id: v.optional(v.string()),
      forecast: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      describe: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      format: v.optional(v.literal('google')),
      app_token: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
