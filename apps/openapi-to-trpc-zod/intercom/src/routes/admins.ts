import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        admin_id: z.int(),
        away_mode_enabled: z
          .boolean()
          .meta({
            description:
              'Set to `true` to change the status of the admin to away, or `false` to set them back to active.',
            examples: [true],
          }),
        away_mode_reassign: z
          .boolean()
          .meta({
            description:
              'Set to "true" to assign any new conversation replies to your default inbox.',
            examples: [false],
          }),
        away_status_reason_id: z
          .int()
          .meta({
            description:
              "The unique identifier of the away status reason. Only allowed when `away_mode_enabled` is `true`, and the reason can't be archived, unless it is already the admin's current reason. Required if your workspace makes away status reasons mandatory.",
            examples: [12345],
          })
          .exactOptional(),
      }),
    )
    .output(AdminSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsActivityLogs: t.procedure
    .input(
      z.object({
        created_at_after: z.string().exactOptional(),
        created_at_before: z.string().exactOptional(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().min(1).max(250).default(20).exactOptional(),
      }),
    )
    .output(ActivityLogListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdminsActivityLogsSearch: t.procedure
    .input(
      z.object({
        created_at_after: z
          .int()
          .meta({
            description:
              'The start date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to 30 days before the request.',
            examples: [1677253093],
          })
          .exactOptional(),
        created_at_before: z
          .int()
          .meta({
            description:
              'The end date that you request data for. It must be formatted as a UNIX timestamp. If you leave it out, it defaults to the time of the request.',
            examples: [1677861493],
          })
          .exactOptional(),
        event_types: z
          .array(z.string())
          .meta({
            description:
              'An optional list of event types to filter activity logs by. Use the list all activity log event types endpoint to retrieve available values.',
            examples: [['app_name_change', 'message_state_change']],
          })
          .exactOptional(),
        page: z
          .int()
          .default(1)
          .meta({ description: 'The page number of results to return.', examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .min(1)
          .max(250)
          .default(20)
          .meta({
            description: 'The number of results per page. Must be between 1 and 250.',
            examples: [20],
          })
          .exactOptional(),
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
    .input(z.object({ display_avatar: z.boolean().exactOptional() }))
    .output(AdminListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdminsAdminId: t.procedure
    .input(z.object({ admin_id: z.int() }))
    .output(AdminSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdminsRemove: t.procedure
    .input(
      z.object({
        admin_id: z.int(),
        reassign_messages_admin_id: z.int(),
        reassign_owner_admin_id: z.int(),
        reassign_articles_author_id: z.int(),
        reassign_conversations_admin_id: z.int(),
        reassign_replies_teams: z
          .array(
            z.object({
              team_id: z
                .int()
                .meta({ examples: [789] })
                .exactOptional(),
              assignee_id: z
                .int()
                .meta({ examples: [456] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({ description: 'The unique identifier of the removed admin.', examples: ['123'] })
          .exactOptional(),
        object: z
          .literal('admin')
          .meta({ examples: ['admin'] })
          .exactOptional(),
        removed: z
          .literal('true')
          .meta({
            description: 'Whether the admin was removed. Returned as the string `"true"`.',
            examples: ['true'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
