import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const xSamplesLanguagesRouter = t.router({
  getXSamplesLanguages: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postXSamplesLanguages: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
