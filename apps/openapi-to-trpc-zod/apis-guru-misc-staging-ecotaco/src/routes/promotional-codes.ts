import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const promotionalCodesRouter = t.router({
  getPromotionalCodes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postPromotionalCodes: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
