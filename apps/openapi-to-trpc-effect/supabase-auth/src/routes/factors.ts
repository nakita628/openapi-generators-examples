import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AccessTokenResponseSchemaSchema,
  MFARecoveryCodesSchemaSchema,
  MFARecoveryCodesStatusSchemaSchema,
  TOTPPhoneChallengeResponseSchema,
  WebAuthnChallengeResponseSchema,
} from '../components'

const t = initTRPC.create()

export const factorsRouter = t.router({
  postFactors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          factor_type: Schema.Literals(['totp', 'phone', 'webauthn']),
          friendly_name: Schema.optionalKey(Schema.String),
          issuer: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          phone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.Literals(['totp', 'phone', 'webauthn'])),
          totp: Schema.optionalKey(
            Schema.Struct({
              qr_code: Schema.optionalKey(Schema.String),
              secret: Schema.optionalKey(Schema.String),
              uri: Schema.optionalKey(Schema.String),
            }),
          ),
          phone: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsFactorIdChallenge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          factorId: Schema.String.check(Schema.isUUID()),
          channel: Schema.optionalKey(Schema.Literals(['sms', 'whatsapp'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([TOTPPhoneChallengeResponseSchema, WebAuthnChallengeResponseSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsFactorIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          factorId: Schema.String.check(Schema.isUUID()),
          challenge_id: Schema.String.check(Schema.isUUID()),
          code: Schema.optionalKey(Schema.String),
          webauthn: Schema.optionalKey(
            Schema.Struct({
              type: Schema.Literals(['create', 'request']).annotate({
                description: 'Type of WebAuthn operation',
              }),
              credential_response: Schema.Struct({}).annotate({
                description: 'WebAuthn credential response from the client',
              }),
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessTokenResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFactorsFactorId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ factorId: Schema.String.check(Schema.isUUID()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFactorsRecoveryCodes: t.procedure
    .output(Schema.toStandardSchemaV1(MFARecoveryCodesStatusSchemaSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsRecoveryCodes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          friendly_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "Name shown in the user's factor list. Subject to the same per-user uniqueness rule as any other factor. Defaults to `Recovery codes` when omitted or blank.\n",
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MFARecoveryCodesSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFactorsRecoveryCodes: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['2b306a77-21dc-4110-ba71-537cb56b9e98'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsRecoveryCodesVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.annotate({
            description:
              'The recovery code to redeem. Separators, whitespace and letter case are ignored.',
            jsonSchemaExamples: ['K4M9-X7QP-2AB8-HT3Z'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccessTokenResponseSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFactorsRecoveryCodesRegenerate: t.procedure
    .output(Schema.toStandardSchemaV1(MFARecoveryCodesSchemaSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
