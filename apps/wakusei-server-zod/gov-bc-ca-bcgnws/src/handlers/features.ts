import { os } from '@orpc/server'
import * as z from 'zod'

export const getFeaturesFeatureId = os
  .route({
    method: 'GET',
    path: '/features/{featureId}',
    tags: ['feature'],
    summary: 'Get a feature by its featureId',
    description: 'Get information about the geographical feature with the specified featureId.',
    successDescription:
      'Information about the feature with the specified featureId (XML format only)',
  })
  .input(
    z.object({
      featureId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
