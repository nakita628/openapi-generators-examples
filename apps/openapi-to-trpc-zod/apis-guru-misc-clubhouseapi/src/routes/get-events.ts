import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const getEventsRouter = t.router({
  getGetEvents: t.procedure
    .input(
      z.object({
        is_filtered: z.boolean().exactOptional(),
        page_size: z.int().exactOptional(),
        page: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
