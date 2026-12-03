import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const ipTxtRouter = t.router({
  getIpTxt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
