import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const tutorialRouter = t.router({
  getTutorial: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
