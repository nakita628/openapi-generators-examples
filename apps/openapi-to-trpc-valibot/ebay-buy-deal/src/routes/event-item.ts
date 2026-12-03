import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventItemSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const eventItemRouter = t.router({
  getEventItem: t.procedure
    .input(
      v.object({
        category_ids: v.optional(v.string()),
        delivery_country: v.optional(v.string()),
        event_ids: v.string(),
        limit: v.optional(v.string()),
        offset: v.optional(v.string()),
      }),
    )
    .output(EventItemSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
