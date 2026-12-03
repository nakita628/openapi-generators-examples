import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const descriptionRouter = t.router({
  getDescription: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
