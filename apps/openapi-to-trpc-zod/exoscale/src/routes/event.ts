import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const eventRouter = t.router({
  getEvent: t.procedure
    .input(
      z.object({
        from: z.iso.datetime({ offset: true }).exactOptional(),
        to: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(z.array(EventSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
