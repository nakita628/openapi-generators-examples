import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteUsageLimit = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteUsageLimit',
    description: 'Deletes a usage limit from a cluster.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      UsageLimitId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeleteUsageLimit'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('DeleteUsageLimit'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
