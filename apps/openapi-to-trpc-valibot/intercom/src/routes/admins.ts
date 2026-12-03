import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        admin_id: v.pipe(v.number(), v.integer()),
        away_mode_enabled: v.pipe(
          v.boolean(),
          v.description(
            'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
          ),
          v.metadata({ examples: [true] }),
        ),
        away_mode_reassign: v.pipe(
          v.boolean(),
          v.description(
            'Set to "true" to assign any new conversation replies to your default inbox.',
          ),
          v.metadata({ examples: [false] }),
        ),
        away_status_reason_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
            ),
            v.metadata({ examples: [12345] }),
          ),
        ),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsActivityLogs: t.procedure
    .input(
      v.object({
        created_at_after: v.optional(v.string()),
        created_at_before: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 20),
      }),
    )
    .output(ActivityLogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsActivityLogsSearch: t.procedure
    .input(
      v.object({
        created_at_after: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
            ),
            v.metadata({ examples: [1677253093] }),
          ),
        ),
        created_at_before: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
            ),
            v.metadata({ examples: [1677861493] }),
          ),
        ),
        event_types: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
            ),
            v.metadata({ examples: [['app_name_change', 'message_state_change']] }),
          ),
        ),
        page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer()), 1),
          v.description('The page number of results to return.'),
          v.metadata({ examples: [1] }),
        ),
        per_page: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)), 20),
          v.description('The number of results per page. Must be between 1 and 250.'),
          v.metadata({ examples: [20] }),
        ),
      }),
    )
    .output(ActivityLogListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsActivityLogEventTypes: t.procedure.output(ActivityLogEventTypeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAdmins: t.procedure
    .input(v.partial(v.object({ display_avatar: v.boolean() })))
    .output(AdminListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsAdminId: t.procedure
    .input(v.object({ admin_id: v.pipe(v.number(), v.integer()) }))
    .output(AdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminsRemove: t.procedure
    .input(
      v.object({
        admin_id: v.pipe(v.number(), v.integer()),
        reassign_messages_admin_id: v.pipe(v.number(), v.integer()),
        reassign_owner_admin_id: v.pipe(v.number(), v.integer()),
        reassign_articles_author_id: v.pipe(v.number(), v.integer()),
        reassign_conversations_admin_id: v.pipe(v.number(), v.integer()),
        reassign_replies_teams: v.optional(
          v.array(
            v.partial(
              v.object({
                team_id: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [789] })),
                assignee_id: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.metadata({ examples: [456] }),
                ),
              }),
            ),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the removed admin.'),
            v.metadata({ examples: ['123'] }),
          ),
          object: v.pipe(v.literal('admin'), v.metadata({ examples: ['admin'] })),
          removed: v.pipe(
            v.literal('true'),
            v.description('Whether the admin was removed. Returned as the string `"true"`.'),
            v.metadata({ examples: ['true'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
