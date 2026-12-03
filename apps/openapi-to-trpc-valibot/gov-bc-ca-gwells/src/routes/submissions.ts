import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const submissionsRouter = t.router({
  getSubmissionsOptions: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
