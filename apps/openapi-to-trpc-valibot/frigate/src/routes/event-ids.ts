import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EventResponseSchema } from '../components'

const t = initTRPC.create()

export const eventIdsRouter = t.router({
  getEventIds: t.procedure
    .input(v.object({ ids: v.string() }))
    .output(v.array(EventResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
