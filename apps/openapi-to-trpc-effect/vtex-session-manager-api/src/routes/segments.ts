import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const segmentsRouter = t.router({
  getSegments: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
