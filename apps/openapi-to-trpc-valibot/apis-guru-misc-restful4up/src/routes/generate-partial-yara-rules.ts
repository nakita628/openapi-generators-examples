import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const generatePartialYaraRulesRouter = t.router({
  postGeneratePartialYaraRules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
