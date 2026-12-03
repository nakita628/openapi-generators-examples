import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  WebauthnAssertBodySchema,
  WebauthnAssertionSchema,
  WebauthnCreateBodySchema,
  WebauthnCreatedCredentialSchema,
  WebauthnCredentialSchema,
} from '../components'

const t = initTRPC.create()

export const webauthnRouter = t.router({
  postWebauthnCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WebauthnCreateBodySchema))
    .output(Schema.toStandardSchemaV1(WebauthnCreatedCredentialSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebauthnList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rp_id: Schema.optionalKey(Schema.String),
          item_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(WebauthnCredentialSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebauthnAssert: t.procedure
    .input(Schema.toStandardSchemaV1(WebauthnAssertBodySchema))
    .output(Schema.toStandardSchemaV1(WebauthnAssertionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebauthnDelete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          error: Schema.optionalKey(Schema.Boolean),
          id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          item_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
