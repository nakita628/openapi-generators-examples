import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionAssociateDataShareConsumer = os
  .route({
    method: 'GET',
    path: '/#Action=AssociateDataShareConsumer',
    description:
      'From a datashare consumer account, associates a datashare with the account (AssociateEntireAccount) or the specified namespace (ConsumerArn). If you make this association, the consumer can consume the datashare.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DataShareArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      AssociateEntireAccount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      ConsumerArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      ConsumerRegion: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('AssociateDataShareConsumer'),
      Version: v.literal('2012-12-01'),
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
    v.object({ Action: v.literal('AssociateDataShareConsumer'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
