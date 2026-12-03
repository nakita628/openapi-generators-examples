import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const linksRouter = t.router({
  getLinksNOffset: t.procedure.input(z.object({ n: z.int(), offset: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
