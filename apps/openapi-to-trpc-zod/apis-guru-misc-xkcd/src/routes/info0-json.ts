import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const info0JsonRouter = t.router({
  getInfo0Json: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
