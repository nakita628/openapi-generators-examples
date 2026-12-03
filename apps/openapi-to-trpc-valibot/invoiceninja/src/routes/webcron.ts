import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const webcronRouter = t.router({
  getWebcron: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
