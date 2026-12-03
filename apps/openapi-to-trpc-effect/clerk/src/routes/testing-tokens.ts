import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TestingTokenSchema } from '../components'

const t = initTRPC.create()

export const testingTokensRouter = t.router({
  postTestingTokens: t.procedure
    .output(Schema.toStandardSchemaV1(TestingTokenSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
