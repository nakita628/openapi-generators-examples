import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const dumpsRouter = t.router({
  postDumps: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
