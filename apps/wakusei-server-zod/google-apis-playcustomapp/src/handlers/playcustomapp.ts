import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomAppSchema } from '../components'

export const postPlaycustomappV1AccountsAccountCustomApps = os
  .route({
    method: 'POST',
    path: '/playcustomapp/v1/accounts/{account}/customApps',
    tags: ['accounts'],
    description: 'Creates a new custom app.',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      account: z.string(),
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
  .output(CustomAppSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
