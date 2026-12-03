import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAccountIntegrationsResponseSchema } from '../components'

export const postIntegrations = os
  .route({
    method: 'POST',
    path: '/integrations',
    description: 'Lists all of the integrations associated to a specific URI in the AWS account.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      'next-token': z.string().min(1).max(1024).exactOptional(),
      'max-results': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      'include-hidden': z.stringbool().exactOptional(),
      Uri: z
        .string()
        .min(1)
        .max(255)
        .meta({ description: 'The URI of the S3 bucket or any other type of data source.' }),
    }),
  )
  .output(ListAccountIntegrationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
