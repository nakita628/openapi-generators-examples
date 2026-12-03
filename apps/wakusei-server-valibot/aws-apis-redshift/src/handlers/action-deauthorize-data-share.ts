import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeauthorizeDataShare = os
  .route({
    method: 'GET',
    path: '/#Action=DeauthorizeDataShare',
    description:
      'From a datashare producer account, removes authorization from the specified datashare. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DataShareArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      ConsumerIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('DeauthorizeDataShare'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeauthorizeDataShare = os
  .route({
    method: 'POST',
    path: '/#Action=DeauthorizeDataShare',
    description:
      'From a datashare producer account, removes authorization from the specified datashare. ',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeauthorizeDataShare'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
