import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAccountIntegrationsResponseSchema } from '../components'

export const postIntegrations = os
  .route({
    method: 'POST',
    path: '/integrations',
    description: 'Lists all of the integrations associated to a specific URI in the AWS account.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      'next-token': v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))),
      'max-results': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      'include-hidden': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Uri: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        v.description('The URI of the S3 bucket or any other type of data source.'),
      ),
    }),
  )
  .output(ListAccountIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
