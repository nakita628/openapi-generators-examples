import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDeauthorizeDataShare = os
  .route({
    method: 'GET',
    path: '/#Action=DeauthorizeDataShare',
    description:
      'From a datashare producer account, removes authorization from the specified datashare. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DataShareArn: z.string().max(2147483647),
      ConsumerIdentifier: z.string().max(2147483647),
      Action: z.literal('DeauthorizeDataShare'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('DeauthorizeDataShare'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
