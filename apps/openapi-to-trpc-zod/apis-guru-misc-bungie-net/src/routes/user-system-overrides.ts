import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const UserSystemOverridesRouter = t.router({
  getUserSystemOverrides: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
