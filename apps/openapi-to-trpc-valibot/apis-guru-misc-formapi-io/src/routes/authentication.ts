import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const authenticationRouter = t.router({
  getAuthentication: t.procedure.output(v.object({ status: v.literal('success') })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
