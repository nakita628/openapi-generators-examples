import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { LoginSchema, TokenBodySchema, TokenSchema, TtlSchema } from '../components'

const t = initTRPC.create()

export const authRouter = t.router({
  postAuthObtain: t.procedure
    .input(Schema.toStandardSchemaV1(LoginSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(TokenSchema),
          ttl: Schema.optionalKey(TtlSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRefresh: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(TokenSchema),
          ttl: Schema.optionalKey(TtlSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthRevoke: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(TokenSchema),
          ttl: Schema.optionalKey(TtlSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthVerify: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(TokenBodySchema) })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(TokenSchema),
          ttl: Schema.optionalKey(TtlSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
