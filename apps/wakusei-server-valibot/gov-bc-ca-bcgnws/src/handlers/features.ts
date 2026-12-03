import { os } from '@orpc/server'
import * as v from 'valibot'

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
    v.object({
      featureId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
