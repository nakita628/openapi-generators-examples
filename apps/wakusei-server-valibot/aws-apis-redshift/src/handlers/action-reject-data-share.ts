import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRejectDataShare = os
  .route({
    method: 'GET',
    path: '/#Action=RejectDataShare',
    description: 'From a datashare consumer account, rejects the specified datashare.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DataShareArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('RejectDataShare'),
      Version: v.literal('2012-12-01'),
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
  .input(v.object({ Action: v.literal('RejectDataShare'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
