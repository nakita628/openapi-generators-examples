import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRejectDataShare = os
  .route({
    method: 'GET',
    path: '/#Action=RejectDataShare',
    description: 'From a datashare consumer account, rejects the specified datashare.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DataShareArn: z.string().max(2147483647),
      Action: z.literal('RejectDataShare'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRejectDataShare = os
  .route({
    method: 'POST',
    path: '/#Action=RejectDataShare',
    description: 'From a datashare consumer account, rejects the specified datashare.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('RejectDataShare'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
