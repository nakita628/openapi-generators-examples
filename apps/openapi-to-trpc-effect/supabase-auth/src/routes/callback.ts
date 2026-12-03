import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const callbackRouter = t.router({
  getCallback: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCallback: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
