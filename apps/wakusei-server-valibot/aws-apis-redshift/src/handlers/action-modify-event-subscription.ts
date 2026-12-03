import { os } from '@orpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

export const getActionModifyEventSubscription = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyEventSubscription',
    description: 'Modifies an existing Amazon Redshift event notification subscription.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SubscriptionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      SnsTopicArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SourceType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SourceIds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      EventCategories: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.intersect([StringSchema, v.any()])),
        ),
      ),
      Severity: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Enabled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      Action: v.literal('ModifyEventSubscription'),
      Version: v.literal('2012-12-01'),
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
    v.object({ Action: v.literal('ModifyEventSubscription'), Version: v.literal('2012-12-01') }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
