import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAuthorizeDataShare = os
  .route({
    method: 'GET',
    path: '/#Action=AuthorizeDataShare',
    description:
      'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DataShareArn: z.string().max(2147483647),
      ConsumerIdentifier: z.string().max(2147483647),
      Action: z.literal('AuthorizeDataShare'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAuthorizeDataShare = os
  .route({
    method: 'POST',
    path: '/#Action=AuthorizeDataShare',
    description:
      'From a data producer account, authorizes the sharing of a datashare with one or more consumer accounts or managing entities. To authorize a datashare for a data consumer, the producer account must have the correct access permissions.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('AuthorizeDataShare'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
