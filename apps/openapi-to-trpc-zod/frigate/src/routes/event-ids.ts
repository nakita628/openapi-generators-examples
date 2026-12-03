import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventResponseSchema } from '../components'

const t = initTRPC.create()

export const eventIdsRouter = t.router({
  getEventIds: t.procedure
    .input(z.object({ ids: z.string() }))
    .output(z.array(EventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
