import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CancelLegalHoldOutputSchema,
  CreateLegalHoldOutputSchema,
  DateRangeSchema,
  GetLegalHoldOutputSchema,
  ListLegalHoldsOutputSchema,
  ListRecoveryPointsByLegalHoldOutputSchema,
  ResourceIdentifiersSchema,
  TagValueSchema,
  VaultNamesSchema,
} from '../components'

const t = initTRPC.create()

export const legalHoldsRouter = t.router({
  deleteLegalHoldsLegalHoldIdCancelDescription: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legalHoldId: Schema.String,
          cancelDescription: Schema.String,
          retainRecordInDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CancelLegalHoldOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHolds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListLegalHoldsOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLegalHolds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Title: Schema.String.annotate({
            description: 'This is the string title of the legal hold.',
          }),
          Description: Schema.String.annotate({
            description: 'This is the string description of the legal hold.',
          }),
          IdempotencyToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'This is a user-chosen string used to distinguish between otherwise identical calls. Retrying a successful request with the same idempotency token results in a success message with no action taken.',
            }),
          ),
          RecoveryPointSelection: Schema.optionalKey(
            Schema.Struct({
              VaultNames: Schema.optionalKey(
                (() => {
                  const M0 = VaultNamesSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'These are the names of the vaults in which the selected recovery points are contained.',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              ResourceIdentifiers: Schema.optionalKey(
                (() => {
                  const M0 = ResourceIdentifiersSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'These are the resources included in the resource selection (including type of resources and vaults).',
                  })
                  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                    Schema.is(M0)(input) && Schema.is(M1)(input)
                  return Schema.Unknown.pipe(
                    Schema.decodeTo(Schema.declare(isAll), {
                      decode: SchemaGetter.transformEffect((input) =>
                        Effect.all([
                          Schema.decodeUnknownEffect(M0)(input),
                          Schema.decodeUnknownEffect(M1)(input),
                        ]).pipe(
                          Effect.mapError((error) => error.issue),
                          Effect.flatMap((values) => {
                            const merged = values.every(
                              (value) =>
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
                            )
                              ? Object.assign({}, ...values)
                              : values[0]
                            return isAll(merged)
                              ? Effect.succeed(merged)
                              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                          }),
                        ),
                      ),
                      encode: SchemaGetter.passthrough({ strict: false }),
                    }),
                  )
                })(),
              ),
              DateRange: Schema.optionalKey(DateRangeSchema),
            }).annotate({
              description:
                'This specifies criteria to assign a set of resources, such as resource types or backup vaults.',
            }),
          ),
          Tags: Schema.optionalKey(
            Schema.Record(Schema.String, TagValueSchema).annotate({
              description:
                'Optional tags to include. A tag is a key-value pair you can use to manage, filter, and search for your resources. Allowed characters include UTF-8 letters, numbers, spaces, and the following characters: + - = . _ : /. ',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateLegalHoldOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldsLegalHoldId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ legalHoldId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetLegalHoldOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLegalHoldsLegalHoldIdRecoveryPoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          legalHoldId: Schema.String,
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRecoveryPointsByLegalHoldOutputSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
