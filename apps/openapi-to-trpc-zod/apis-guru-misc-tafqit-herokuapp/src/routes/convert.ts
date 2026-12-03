import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const convertRouter = t.router({
  postConvert: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
