import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const schemaRouter = t.router({
  getSchema: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
