import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const newsfeedsRouter = t.router({
  getNewsfeedsBlog: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getNewsfeedsEngineering: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
