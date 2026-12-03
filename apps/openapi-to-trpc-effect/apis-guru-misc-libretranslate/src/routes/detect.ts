import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const detectRouter = t.router({
  postDetect: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
