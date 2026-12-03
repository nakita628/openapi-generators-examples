import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DealItemSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const dealItemRouter = t.router({
  getDealItem: t.procedure
    .input(
      v.partial(
        v.object({
          category_ids: v.string(),
          commissionable: v.string(),
          delivery_country: v.string(),
          limit: v.string(),
          offset: v.string(),
        }),
      ),
    )
    .output(DealItemSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
