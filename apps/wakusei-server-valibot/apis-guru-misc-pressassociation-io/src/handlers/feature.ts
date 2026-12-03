import { os } from '@orpc/server'
import * as v from 'valibot'

export const getFeature = os
  .route({
    method: 'GET',
    path: '/feature',
    tags: ['Feature'],
    summary: 'Feature Collection',
    description: 'Return a collection of Feature.',
  })
  .input(
    v.object({
      type: v.optional(v.optional(v.string(), 'netflix-monthly')),
      date: v.optional(v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15')),
      start: v.optional(v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15')),
      end: v.optional(v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-10-15')),
    }),
  )
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeatureFeatureId = os
  .route({
    method: 'GET',
    path: '/feature/{featureId}',
    tags: ['Feature'],
    summary: 'Feature Detail',
    description: 'Return the content of the selected feature.',
  })
  .input(v.object({ featureId: v.string() }))
  .output(v.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
