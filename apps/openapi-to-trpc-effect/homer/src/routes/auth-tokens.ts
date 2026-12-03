import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AuthTokenCreateResponseSchema,
  AuthTokenCreateSchema,
  AuthTokenListResponseSchema,
  AuthTokenResponseSchema,
  AuthTokenUpdateSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const authTokensRouter = t.router({
  getAuthTokens: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[active]': Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AuthTokenListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAuthTokens: t.procedure
    .input(Schema.toStandardSchemaV1(AuthTokenCreateSchema))
    .output(Schema.toStandardSchemaV1(AuthTokenCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAuthTokensTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })))
    .output(Schema.toStandardSchemaV1(AuthTokenResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAuthTokensTokenId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tokenId: Schema.String, body: AuthTokenUpdateSchema }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAuthTokensTokenId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ tokenId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
