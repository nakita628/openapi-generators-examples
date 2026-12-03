import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  BankAccountBaseSchema,
  BankAccountSchema,
  BankAccountVerifySchema,
  BankDeletionSchema,
  BankIdSchema,
  DateFilterSchema,
  ListSchema,
  MetadataSchema,
} from '../components'

const t = initTRPC.create()

export const bankAccountsRouter = t.router({
  postBankAccountsBankIdVerify: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ bank_id: BankIdSchema, body: BankAccountVerifySchema }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccountsBankId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bank_id: BankIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBankAccountsBankId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ bank_id: BankIdSchema })))
    .output(Schema.toStandardSchemaV1(BankDeletionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBankAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
            .annotate({ jsonSchemaExamples: [10] }),
          'before/after': Schema.optionalKey(
            Schema.Struct({
              before: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          include: Schema.optionalKey(Schema.Array(Schema.String)),
          date_created: Schema.optionalKey(DateFilterSchema),
          metadata: Schema.optionalKey(MetadataSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ListSchema
          const M1 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(BankAccountSchema).annotate({ description: 'list of bank_accounts' }),
            ),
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
                        typeof value === 'object' && value !== null && !Array.isArray(value),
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBankAccounts: t.procedure
    .input(Schema.toStandardSchemaV1(BankAccountBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
