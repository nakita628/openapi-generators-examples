import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const errorsRouter = t.router({
  getErrors: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
