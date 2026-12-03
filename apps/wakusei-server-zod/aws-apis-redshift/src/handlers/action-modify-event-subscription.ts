import { os } from '@orpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

export const getActionModifyEventSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyEventSubscription',
    description: 'Modifies an existing Amazon Redshift event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SubscriptionName: z.string().max(2147483647),
      SnsTopicArn: z.string().max(2147483647).exactOptional(),
      SourceType: z.string().max(2147483647).exactOptional(),
      SourceIds: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      EventCategories: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.intersection(StringSchema, z.any())),
        )
        .exactOptional(),
      Severity: z.string().max(2147483647).exactOptional(),
      Enabled: z.stringbool().exactOptional(),
      Action: z.literal('ModifyEventSubscription'),
      Version: z.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyEventSubscription = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyEventSubscription',
    description: 'Modifies an existing Amazon Redshift event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    z.object({ Action: z.literal('ModifyEventSubscription'), Version: z.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
