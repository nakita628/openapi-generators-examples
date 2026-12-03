import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const pingRouter = t.router({
  getPing: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  headPing: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
