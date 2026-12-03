import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const examplesRouter = t.router({
  getExamples: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
