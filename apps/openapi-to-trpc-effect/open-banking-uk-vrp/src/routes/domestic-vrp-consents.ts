import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  OBActiveOrHistoricCurrencyAndAmountSchema,
  OBDomesticVRPConsentRequestSchema,
  OBDomesticVRPConsentResponseSchema,
  OBDomesticVRPControlParametersSchema,
  OBDomesticVRPInitiationSchema,
  OBRisk1Schema,
  OBVRPFundsConfirmationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const domesticVrpConsentsRouter = t.router({
  postDomesticVrpConsents: t.procedure
    .input(Schema.toStandardSchemaV1(OBDomesticVRPConsentRequestSchema))
    .output(Schema.toStandardSchemaV1(OBDomesticVRPConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDomesticVrpConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .output(Schema.toStandardSchemaV1(OBDomesticVRPConsentResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDomesticVrpConsentsConsentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConsentId: Schema.String,
          Data: Schema.Struct({
            ReadRefundAccount: Schema.optionalKey(
              Schema.Literals(['Yes', 'No']).annotate({
                description:
                  'Indicates whether the `RefundAccount` object should be included in the response\n',
              }),
            ),
            ControlParameters: OBDomesticVRPControlParametersSchema,
            Initiation: OBDomesticVRPInitiationSchema,
          }),
          Risk: OBRisk1Schema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBDomesticVRPConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDomesticVrpConsentsConsentId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ ConsentId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDomesticVrpConsentsConsentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConsentId: Schema.String,
          body: Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                op: Schema.Literals(['add', 'remove', 'replace', 'move', 'copy', 'test']).annotate({
                  description: 'The operation to perform',
                }),
                path: Schema.String.annotate({
                  description:
                    'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
                }),
                from: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
                  }),
                ),
                value: Schema.optionalKey(
                  Schema.Unknown.annotate({
                    description:
                      'The value to add, replace, or test against. This may be a single string or an array of strings',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['op', 'path', 'from', 'value'].includes(key)),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBDomesticVRPConsentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDomesticVrpConsentsConsentIdFundsConfirmation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ConsentId: Schema.String,
          Data: Schema.Struct({
            ConsentId: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description:
                'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
            }),
            Reference: Schema.optionalKey(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 35, {
                  expected: 'a string of at most 35 characters',
                }),
              ).annotate({
                description:
                  'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
              }),
            ),
            InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBVRPFundsConfirmationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
