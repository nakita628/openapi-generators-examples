import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionModifyUsageLimit = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyUsageLimit',
    description:
      "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      UsageLimitId: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Amount: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      BreachAction: v.optional(v.picklist(['log', 'emit-metric', 'disable'])),
      Action: v.literal('ModifyUsageLimit'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifyUsageLimit = os
  .route({
    method: 'POST',
    path: '/#Action=ModifyUsageLimit',
    description:
      "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('ModifyUsageLimit'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
