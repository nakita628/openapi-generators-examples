import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const chargesRouter = t.router({
  getCharges: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCharges: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
