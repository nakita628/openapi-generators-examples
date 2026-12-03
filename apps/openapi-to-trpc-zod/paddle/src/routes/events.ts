import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema, EventTypeNameSchema, PaginatedMetaSchema } from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  getEvents: t.procedure
    .input(
      z.object({
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        event_type: z.array(EventTypeNameSchema).exactOptional(),
        filter: z.string().exactOptional(),
        to: z.string().exactOptional(),
        from: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(EventSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
