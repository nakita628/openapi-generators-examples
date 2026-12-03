import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  ActivityLogEventTypeListSchema,
  ActivityLogListSchema,
  AdminListSchema,
  AdminSchema,
} from '../components'

const t = initTRPC.create()

export const adminsRouter = t.router({
  putAdminsAdminIdAway: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          admin_id: Schema.Number.check(Schema.isInt()),
          away_mode_enabled: Schema.Boolean.annotate({
            description:
              'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
            jsonSchemaExamples: [true],
          }),
          away_mode_reassign: Schema.Boolean.annotate({
            description:
              'Set to "true" to assign any new conversation replies to your default inbox.',
            jsonSchemaExamples: [false],
          }),
          away_status_reason_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
              jsonSchemaExamples: [12345],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsActivityLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at_after: Schema.optionalKey(Schema.String),
          created_at_before: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(20))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityLogListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsActivityLogsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          created_at_after: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
              jsonSchemaExamples: [1677253093],
            }),
          ),
          created_at_before: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
              jsonSchemaExamples: [1677861493],
            }),
          ),
          event_types: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
              jsonSchemaExamples: [['app_name_change', 'message_state_change']],
            }),
          ),
          page: Schema.Number.check(Schema.isInt())
            .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
            .annotate({
              description: 'The page number of results to return.',
              jsonSchemaExamples: [1],
            }),
          per_page: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(250),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(20)))
            .annotate({
              description: 'The number of results per page. Must be between 1 and 250.',
              jsonSchemaExamples: [20],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityLogListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsActivityLogEventTypes: t.procedure
    .output(Schema.toStandardSchemaV1(ActivityLogEventTypeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdmins: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ display_avatar: Schema.optionalKey(Schema.Boolean) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AdminListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsAdminId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ admin_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(AdminSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminsRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          admin_id: Schema.Number.check(Schema.isInt()),
          reassign_messages_admin_id: Schema.Number.check(Schema.isInt()),
          reassign_owner_admin_id: Schema.Number.check(Schema.isInt()),
          reassign_articles_author_id: Schema.Number.check(Schema.isInt()),
          reassign_conversations_admin_id: Schema.Number.check(Schema.isInt()),
          reassign_replies_teams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                team_id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [789] }),
                ),
                assignee_id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [456] }),
                ),
              }),
            ),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The unique identifier of the removed admin.',
              jsonSchemaExamples: ['123'],
            }),
          ),
          object: Schema.optionalKey(
            Schema.Literal('admin').annotate({ jsonSchemaExamples: ['admin'] }),
          ),
          removed: Schema.optionalKey(
            Schema.Literal('true').annotate({
              description: 'Whether the admin was removed. Returned as the string `"true"`.',
              jsonSchemaExamples: ['true'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
