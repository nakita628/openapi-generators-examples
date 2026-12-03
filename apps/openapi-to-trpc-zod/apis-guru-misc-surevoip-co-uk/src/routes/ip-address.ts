import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const ipAddressRouter = t.router({
  getIpAddress: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
