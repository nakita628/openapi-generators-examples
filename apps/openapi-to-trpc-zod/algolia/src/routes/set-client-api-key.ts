import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const setClientApiKeyRouter = t.router({
  getSetClientApiKey: t.procedure.input(z.object({ apiKey: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
