import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetBuiltinIntentResponseSchema,
  GetBuiltinIntentsResponseSchema,
  GetBuiltinSlotTypesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const builtinsRouter = t.router({
  getBuiltinsIntentsSignature: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ signature: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetBuiltinIntentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuiltinsIntents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.Literals([
              'de-DE',
              'en-AU',
              'en-GB',
              'en-IN',
              'en-US',
              'es-419',
              'es-ES',
              'es-US',
              'fr-FR',
              'fr-CA',
              'it-IT',
              'ja-JP',
              'ko-KR',
            ]),
          ),
          signatureContains: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBuiltinIntentsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBuiltinsSlottypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(
            Schema.Literals([
              'de-DE',
              'en-AU',
              'en-GB',
              'en-IN',
              'en-US',
              'es-419',
              'es-ES',
              'es-US',
              'fr-FR',
              'fr-CA',
              'it-IT',
              'ja-JP',
              'ko-KR',
            ]),
          ),
          signatureContains: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(50),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBuiltinSlotTypesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
