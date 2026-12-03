import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const setClientApiKeyRouter = t.router({
  getSetClientApiKey: t.procedure.input(v.object({ apiKey: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
