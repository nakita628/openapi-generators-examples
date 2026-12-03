import { initTRPC, TRPCError } from '@trpc/server'

const t = initTRPC.create()

export const applyYaraRulesRouter = t.router({
  postApplyYaraRules: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
