import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionDisassociateDataShareConsumer = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateDataShareConsumer',
    description:
      'From a datashare consumer account, remove association for the specified datashare. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DataShareArn: z.string().max(2147483647),
      DisassociateEntireAccount: z.stringbool().exactOptional(),
      ConsumerArn: z.string().max(2147483647).exactOptional(),
      ConsumerRegion: z.string().max(2147483647).exactOptional(),
      Action: z.literal('DisassociateDataShareConsumer'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDisassociateDataShareConsumer = os
  .route({
    method: 'POST',
    path: '/#Action=DisassociateDataShareConsumer',
    description:
      'From a datashare consumer account, remove association for the specified datashare. ',
    successDescription: 'Success',
  })
  .input(
    z.object({
      Action: z.literal('DisassociateDataShareConsumer'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
