import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ActionResponseWithResultsPublicStatusSchema,
  ActionResponseWithResultsPublicWideStatusSchema,
  ActionResponseWithResultsSubscriptionDefinitionSchema,
  BatchInputPublicStatusRequestSchema,
  BatchResponsePublicBulkOptOutFromAllResponseSchema,
  BatchResponsePublicStatusBulkResponseSchema,
  BatchResponsePublicStatusSchema,
  BatchResponsePublicWideStatusBulkResponseSchema,
} from '../components'

const t = initTRPC.create()

export const communicationPreferencesRouter = t.router({
  getCommunicationPreferences202609Definitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          businessUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          includeTranslations: Schema.optionalKey(
            Schema.Boolean.annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionResponseWithResultsSubscriptionDefinitionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
            description: 'A list of strings representing the inputs for batch operations.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePublicStatusBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            jsonSchemaExamples: [null],
          }),
          inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
            description: 'A list of strings representing the inputs for batch operations.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePublicBulkOptOutFromAllResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchUnsubscribeAllRead: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          inputs: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
            description: 'A list of strings representing the inputs for batch operations.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BatchResponsePublicWideStatusBulkResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesBatchWrite: t.procedure
    .input(Schema.toStandardSchemaV1(BatchInputPublicStatusRequestSchema))
    .output(Schema.toStandardSchemaV1(BatchResponsePublicStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationPreferences202609StatusesSubscriberIdString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionResponseWithResultsPublicStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesSubscriberIdString: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          channel: Schema.Literal('EMAIL').annotate({
            description:
              "The type of communication channel, with 'EMAIL' as the only supported option.",
            jsonSchemaExamples: [null],
          }),
          legalBasis: Schema.optionalKey(
            Schema.Literals([
              'CONSENT_WITH_NOTICE',
              'LEGITIMATE_INTEREST_CLIENT',
              'LEGITIMATE_INTEREST_OTHER',
              'LEGITIMATE_INTEREST_PQL',
              'NON_GDPR',
              'PERFORMANCE_OF_CONTRACT',
              'PROCESS_AND_STORE',
            ]).annotate({
              description:
                "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
              jsonSchemaExamples: [null],
            }),
          ),
          legalBasisExplanation: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An explanation for the legal basis used for communication.',
              jsonSchemaExamples: [null],
            }),
          ),
          statusState: Schema.Literals(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED']).annotate({
            description:
              "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
            jsonSchemaExamples: [null],
          }),
          subscriptionId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description: 'The unique identifier of the subscription to be updated.',
              jsonSchemaExamples: [null],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionResponseWithResultsPublicStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionResponseWithResultsPublicWideStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommunicationPreferences202609StatusesSubscriberIdStringUnsubscribeAll: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.Union([
              Schema.BigInt,
              Schema.Number.check(Schema.isInt()),
              Schema.String.check(Schema.isPattern(/^-?\d+$/)),
            ])
              .pipe(
                Schema.decodeTo(
                  Schema.BigInt,
                  SchemaTransformation.transform({
                    decode: (input) => BigInt(input),
                    encode: (output) => output,
                  }),
                ),
              )
              .check(
                Schema.isBetweenBigInt({
                  minimum: -9223372036854775808n,
                  maximum: 9223372036854775807n,
                }),
              )
              .annotate({ jsonSchemaExamples: [null] }),
          ),
          verbose: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActionResponseWithResultsPublicStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
