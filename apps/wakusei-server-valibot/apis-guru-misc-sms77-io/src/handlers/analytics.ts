import { os } from '@orpc/server'
import * as v from 'valibot'

export const getAnalytics = os
  .route({ method: 'GET', path: '/analytics', tags: ['analytics'] })
  .input(
    v.object({
      start: v.optional(v.string()),
      end: v.optional(v.string()),
      label: v.optional(v.string()),
      subaccounts: v.optional(v.string()),
      group_by: v.optional(v.picklist(['date', 'label', 'subaccount', 'country'])),
    }),
  )
  .output(
    v.partial(
      v.object({
        date: v.string(),
        direct: v.pipe(v.number(), v.integer()),
        economy: v.pipe(v.number(), v.integer()),
        hlr: v.pipe(v.number(), v.integer()),
        inbound: v.pipe(v.number(), v.integer()),
        mnp: v.pipe(v.number(), v.integer()),
        usage_eur: v.pipe(
          v.number(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        voice: v.pipe(v.number(), v.integer()),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
