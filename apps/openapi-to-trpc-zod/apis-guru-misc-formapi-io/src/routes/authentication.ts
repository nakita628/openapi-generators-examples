import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const authenticationRouter = t.router({
  getAuthentication: t.procedure.output(z.object({ status: z.literal('success') })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
