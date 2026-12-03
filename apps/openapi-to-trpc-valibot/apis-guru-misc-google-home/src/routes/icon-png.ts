import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const iconPngRouter = t.router({
  getIconPng: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
