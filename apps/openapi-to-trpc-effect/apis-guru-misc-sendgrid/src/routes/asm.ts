import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  SuppressionGroupRequestBaseSchema,
  SuppressionGroupSchema,
  SuppressionsRequestSchema,
} from '../components'

const t = initTRPC.create()

export const asmRouter = t.router({
  getAsmGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.optionalKey(Schema.Number.check(Schema.isInt())) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SuppressionGroupSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroups: t.procedure
    .input(Schema.toStandardSchemaV1(SuppressionGroupRequestBaseSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.String.annotate({
            description: 'A brief description of the suppression group.',
          }),
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the suppression group.',
          }),
          is_default: Schema.Boolean.annotate({
            description: 'Indicates if this is the default suppression group.',
          }),
          name: Schema.String.annotate({ description: 'The name of the suppression group.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = SuppressionGroupRequestBaseSchema
          const M1 = Schema.Struct({
            id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of the suppression group.',
            }),
            last_email_sent_at: Schema.optionalKey(Schema.NullOr(Schema.String)),
            unsubscribes: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The number of unsubscribes, or suppressions, in this group.',
              }),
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
  deleteAsmGroupsGroupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAsmGroupsGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          body: SuppressionGroupRequestBaseSchema.annotate({
            jsonSchemaExamples: [
              {
                description: 'Suggestions for items our users might like.',
                id: 103,
                name: 'Item Suggestions',
              },
            ],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuppressionGroupSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmGroupsGroupIdSuppressions: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ).annotate({
          description: 'The list of email addresses belonging to the given suppression group.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroupsGroupIdSuppressions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          recipient_emails: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ).annotate({ description: 'The array of email addresses to add or find.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipient_emails: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({ description: 'The email addresses you added to the unsubscribe group' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmGroupsGroupIdSuppressionsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          group_id: Schema.String,
          recipient_emails: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ).annotate({ description: 'The array of email addresses to add or find.' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
        ).annotate({
          description: 'The email address from your search that do exist in the suppression group.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmGroupsGroupIdSuppressionsEmail: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ group_id: Schema.String, email: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(Schema.NullOr(Schema.Unknown)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressions: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            created_at: Schema.Number.check(Schema.isInt()).annotate({
              description: 'A UNIX timestamp indicating when the suppression was created.',
            }),
            email: Schema.String.annotate({
              description: 'The email address that was suppressed.',
            }),
            group_id: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the suppression group that this email address belongs to.',
            }),
            group_name: Schema.String.annotate({
              description: 'The name of the suppression group that this email address belongs to.',
            }),
          }),
        ),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAsmSuppressionsGlobal: t.procedure
    .input(Schema.toStandardSchemaV1(SuppressionsRequestSchema))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipient_emails: Schema.Array(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ),
          ).annotate({ description: 'The email addresses that are globally suppressed' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressionsGlobalEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          recipient_email: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
          ).annotate({
            description:
              'The email address that is globally suppressed. This will be an empty object if the email address you included in your call is not globally suppressed.',
          }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAsmSuppressionsGlobalEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAsmSuppressionsEmail: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ email: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          suppressions: Schema.Array(
            Schema.Struct({
              description: Schema.String.annotate({
                description: 'The description of the suppression group.',
              }),
              id: Schema.Number.check(Schema.isInt()).annotate({
                description: 'The id of the suppression group.',
              }),
              is_default: Schema.Boolean.annotate({
                description: 'Indicates if the suppression group  is set as the default.',
              }),
              name: Schema.String.annotate({ description: 'The name of the suppression group.' }),
              suppressed: Schema.Boolean.annotate({
                description: 'Indicates if the given email address is suppressed for this group.',
              }),
            }),
          ).annotate({ description: 'The array of suppression groups.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
