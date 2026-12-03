import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DealItemSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const dealItemRouter = t.router({
  getDealItem: t.procedure
    .input(
      z.object({
        category_ids: z.string().exactOptional(),
        commissionable: z.string().exactOptional(),
        delivery_country: z.string().exactOptional(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(DealItemSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
