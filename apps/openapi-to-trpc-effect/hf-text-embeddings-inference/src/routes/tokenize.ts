import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TokenizeRequestSchema, TokenizeResponseSchema } from '../components'

const t = initTRPC.create()

export const tokenizeRouter = t.router({
  postTokenize: t.procedure
    .input(Schema.toStandardSchemaV1(TokenizeRequestSchema))
    .output(Schema.toStandardSchemaV1(TokenizeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
