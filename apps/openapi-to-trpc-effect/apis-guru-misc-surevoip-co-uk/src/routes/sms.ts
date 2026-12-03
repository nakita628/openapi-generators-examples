import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const smsRouter = t.router({
  getSms: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
