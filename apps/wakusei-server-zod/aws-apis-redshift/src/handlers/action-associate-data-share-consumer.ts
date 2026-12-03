import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionAssociateDataShareConsumer = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateDataShareConsumer',
    description:
      'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DataShareArn: z.string().max(2147483647),
      AssociateEntireAccount: z.stringbool().exactOptional(),
      ConsumerArn: z.string().max(2147483647).exactOptional(),
      ConsumerRegion: z.string().max(2147483647).exactOptional(),
      Action: z.literal('AssociateDataShareConsumer'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionAssociateDataShareConsumer = os
  .route({
    method: 'POST',
    path: '/#Action=AssociateDataShareConsumer',
    description:
      'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('AssociateDataShareConsumer'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
