import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TokenSchema } from '../components'

const t = initTRPC.create()

export const tokensRouter = t.router({
  postTokensCreateUsingTempToken: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: TokenSchema.annotate({ description: 'Resource object representing token\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTokensCreateForCard: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: TokenSchema.annotate({ description: 'Resource object representing token\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTokensCbTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'cb-token-id': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: TokenSchema.annotate({ description: 'Resource object representing token\n' }),
        }).annotate({ jsonSchemaExamples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
