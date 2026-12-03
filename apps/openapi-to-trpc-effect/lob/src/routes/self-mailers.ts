import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SelfMailerDeletionSchema,
  SelfMailerEditableSchema,
  SelfMailerSchema,
  SelfMailerSizeSchema,
  SendDateSchema,
  SfmIdSchema,
  StatusSchema,
} from '../components'

const t = initTRPC.create()

export const selfMailersRouter = t.router({
  getSelfMailersSfmId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sfm_id: SfmIdSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSelfMailersSfmId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ sfm_id: SfmIdSchema })))
    .output(Schema.toStandardSchemaV1(SelfMailerDeletionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSelfMailers: t.procedure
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
          size: Schema.optionalKey(Schema.Array(SelfMailerSizeSchema)),
          scheduled: Schema.optionalKey(Schema.Boolean),
          send_date: Schema.optionalKey(SendDateSchema),
          mail_type: Schema.optionalKey(MailTypeSchema),
          sort_by: Schema.optionalKey(
            Schema.Struct({
              date_created: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
              send_date: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
            }).check(
              Schema.makeFilter((input) =>
                Schema.is(Schema.Union([Schema.Unknown, Schema.Unknown]))(input),
              ),
            ),
          ),
          campaign_id: Schema.optionalKey(CampaignIdSchema),
          status: Schema.optionalKey(StatusSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = ListSchema
          const M1 = Schema.Struct({
            data: Schema.optionalKey(
              Schema.Array(SelfMailerSchema).annotate({ description: 'list of self_mailers' }),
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
  postSelfMailers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          idempotency_key: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
          ),
          body: SelfMailerEditableSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
