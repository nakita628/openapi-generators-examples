import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const longpollRouter = t.router({
  getLongpoll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
