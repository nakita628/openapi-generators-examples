import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const settingsURouter = t.router({
  getSettingsURuffConfig: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
