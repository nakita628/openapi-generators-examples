import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDisassociateDataShareConsumer = os
  .route({
    method: 'GET',
    path: '/#Action=DisassociateDataShareConsumer',
    description:
      'From a datashare consumer account, remove association for the specified datashare. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DataShareArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      DisassociateEntireAccount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ConsumerArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      ConsumerRegion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('DisassociateDataShareConsumer'),
      Version: v.literal('2012-12-01'),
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
    v.object({
      Action: v.literal('DisassociateDataShareConsumer'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
