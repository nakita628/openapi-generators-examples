import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeleteUsageLimit = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUsageLimit',
    description: 'Deletes a usage limit from a cluster.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      UsageLimitId: z.string().max(2147483647),
      Action: z.literal('DeleteUsageLimit'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteUsageLimit = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteUsageLimit',
    description: 'Deletes a usage limit from a cluster.',
    successDescription: 'Success',
  })
  .input(z.object({ Action: z.literal('DeleteUsageLimit'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
