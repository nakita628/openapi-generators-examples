import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const baggageRouter = t.router({
  getBaggageBaggagetripandcontactSearchID: t.procedure
    .input(v.object({ searchID: v.string() }))
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
