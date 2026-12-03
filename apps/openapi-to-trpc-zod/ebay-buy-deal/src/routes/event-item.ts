import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventItemSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const eventItemRouter = t.router({
  getEventItem: t.procedure
    .input(
      z.object({
        category_ids: z.string().exactOptional(),
        delivery_country: z.string().exactOptional(),
        event_ids: z.string(),
        limit: z.string().exactOptional(),
        offset: z.string().exactOptional(),
      }),
    )
    .output(EventItemSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
