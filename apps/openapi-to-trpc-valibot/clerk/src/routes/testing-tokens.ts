import { initTRPC, TRPCError } from '@trpc/server'
import { TestingTokenSchema } from '../components'

const t = initTRPC.create()

export const testingTokensRouter = t.router({
  postTestingTokens: t.procedure.output(TestingTokenSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
