import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionModifyUsageLimit = os
  .route({
    method: 'GET',
    path: '/#Action=ModifyUsageLimit',
    description:
      "Modifies a usage limit in a cluster. You can't modify the feature type or period of a usage limit.",
    successDescription: 'Success',
  })
  .input(
    z.object({
      UsageLimitId: z.string().max(2147483647),
      Amount: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      BreachAction: z.enum(['log', 'emit-metric', 'disable']).exactOptional(),
      Action: z.literal('ModifyUsageLimit'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('ModifyUsageLimit'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
