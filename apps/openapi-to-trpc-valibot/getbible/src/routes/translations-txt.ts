import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const translationsTxtRouter = t.router({
  getTranslationsTxt: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
