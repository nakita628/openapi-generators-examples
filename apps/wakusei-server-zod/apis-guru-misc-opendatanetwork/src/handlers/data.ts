import { os } from '@orpc/server'
import * as z from 'zod'

export const getDataV1Availability = os
  .route({
    method: 'GET',
    path: '/data/v1/availability/',
    summary: 'Find all available data for some entities',
  })
  .input(z.object({ entity_id: z.string(), app_token: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataV1ConstraintVariable = os
  .route({
    method: 'GET',
    path: '/data/v1/constraint/{variable}',
    summary: 'Get constraint permutations for entities',
  })
  .input(
    z.object({
      variable: z.string(),
      entity_id: z.string(),
      constraint: z.string(),
      app_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataV1MapNew = os
  .route({ method: 'GET', path: '/data/v1/map/new', summary: 'Create a map' })
  .input(
    z.object({
      variable: z.string(),
      entity_id: z.string(),
      constraint: z.string().exactOptional(),
      app_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataV1Values = os
  .route({ method: 'GET', path: '/data/v1/values', summary: 'Get values for variables' })
  .input(
    z.object({
      variable: z.string(),
      entity_id: z.string().exactOptional(),
      forecast: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      describe: z.stringbool().exactOptional(),
      format: z.literal('google').exactOptional(),
      app_token: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
