import { os } from '@orpc/server'
import * as z from 'zod'
import { OperationSchema } from '../components'

export const postV1InitializeCustomer = os
  .route({
    method: 'POST',
    path: '/v1:initializeCustomer',
    tags: ['v1'],
    description:
      'Enables `third party` support in Google Cloud Search. **Note:** This API requires an admin account to execute.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
    }),
  )
  .output(OperationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
