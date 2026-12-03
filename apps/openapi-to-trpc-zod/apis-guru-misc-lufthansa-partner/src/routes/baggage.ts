import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const baggageRouter = t.router({
  getBaggageBaggagetripandcontactSearchID: t.procedure
    .input(z.object({ searchID: z.string() }))
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
