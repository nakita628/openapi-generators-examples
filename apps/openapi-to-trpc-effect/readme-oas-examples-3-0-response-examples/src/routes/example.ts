import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const exampleRouter = t.router({
  getExample: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
