import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const globalRouter = t.router({
  postGlobal: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
