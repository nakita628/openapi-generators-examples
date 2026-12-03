import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const singleTypeMultipleExamplesRouter = t.router({
  getSingleTypeMultipleExamples: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
