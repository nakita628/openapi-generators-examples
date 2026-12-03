import { os } from '@orpc/server'
import * as z from 'zod'

export const getFeature = os
  .route({
    method: 'GET',
    path: '/feature',
    tags: ['Feature'],
    summary: 'Feature Collection',
    description: 'Return a collection of Feature.',
  })
  .input(
    z.object({
      type: z.string().default('netflix-monthly').exactOptional(),
      date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
      start: z.string().regex(/date/).default('2018-09-15').exactOptional(),
      end: z.string().regex(/date/).default('2018-10-15').exactOptional(),
    }),
  )
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getFeatureFeatureId = os
  .route({
    method: 'GET',
    path: '/feature/{featureId}',
    tags: ['Feature'],
    summary: 'Feature Detail',
    description: 'Return the content of the selected feature.',
  })
  .input(z.object({ featureId: z.string() }))
  .output(z.object({}))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
