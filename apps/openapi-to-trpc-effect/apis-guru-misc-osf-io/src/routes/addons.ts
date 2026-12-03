import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const addonsRouter = t.router({
  getAddons: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
