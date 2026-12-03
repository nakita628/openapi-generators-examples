import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ObtainTokenRequestSchema,
  ObtainTokenResponseSchema,
  RenewTokenResponseSchema,
  RevokeTokenRequestSchema,
  RevokeTokenResponseSchema,
} from '../components'

const t = initTRPC.create()

export const oauth2Router = t.router({
  postOauth2ClientsClientIdAccessTokenRenew: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          access_token: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({ description: 'The token you want to renew.' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RenewTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2Revoke: t.procedure
    .input(Schema.toStandardSchemaV1(RevokeTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(RevokeTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOauth2Token: t.procedure
    .input(Schema.toStandardSchemaV1(ObtainTokenRequestSchema))
    .output(Schema.toStandardSchemaV1(ObtainTokenResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
