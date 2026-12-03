import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ActivityLogEventTypeListSchema,
  ActivityLogListSchema,
  AdminListSchema,
  AdminSchema,
} from '../components'

export const putAdminsAdminIdAway = os
  .route({
    method: 'PUT',
    path: '/admins/{admin_id}/away',
    tags: ['Admins'],
    summary: 'Set an admin to away',
    description:
      'You can set an Admin as away for the Inbox.\n\nWhen `away_mode_reassign` is `true`, the request can return a `403` if the teammate does not have Inbox access.\n\nRequires the `update_admins` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      admin_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminsActivityLogs = os
  .route({
    method: 'GET',
    path: '/admins/activity_logs',
    tags: ['Admins'],
    summary: 'List all activity logs',
    description:
      'You can get a log of activities by all admins in an app.\n\nRequires the `read_admins` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      created_at_after: z.string().exactOptional(),
      created_at_before: z.string().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(ActivityLogListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdminsActivityLogsSearch = os
  .route({
    method: 'POST',
    path: '/admins/activity_logs/search',
    tags: ['Admins'],
    summary: 'Search activity logs',
    description:
      'Search and filter admin activity logs using a POST request with event type filter in the request body. You can find more details about the available event types in the List all activity log event types endpoint.\n\nResults are paginated by page number. Use `page` and `per_page` in the request body to choose a page. The `next` link in the response is a URL that keeps the query string of the request URL and sets `page` and `per_page` for the next page. It does not include the filters from your request body. To fetch the next page, send a POST request with the same request body to that URL. Query parameters in the `next` URL take precedence over `page` and `per_page` in the body.\n\nRequires the `read_admins` OAuth scope.\n',
    successDescription: 'Successful response',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminsActivityLogEventTypes = os
  .route({
    method: 'GET',
    path: '/admins/activity_log_event_types',
    tags: ['Admins'],
    summary: 'List all activity log event types',
    description:
      'You can get a list of all activity log event types. This is useful for discovering valid values to use with the `event_types` filter on the Search activity logs endpoint.\n\nRequires the `read_admins` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .output(ActivityLogEventTypeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdmins = os
  .route({
    method: 'GET',
    path: '/admins',
    tags: ['Admins'],
    summary: 'List all admins',
    description:
      'You can fetch a list of admins for a given workspace.\n\nRequires the `read_admins` OAuth scope.\n',
    successDescription: 'Successful response',
  })
  .input(z.object({ display_avatar: z.stringbool().exactOptional() }))
  .output(AdminListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdminsAdminId = os
  .route({
    method: 'GET',
    path: '/admins/{admin_id}',
    tags: ['Admins'],
    summary: 'Retrieve an admin',
    description:
      'You can retrieve the details of a single admin.\n\nRequires the `read_single_admin` or `read_admins` OAuth scope.\n',
    successDescription: 'Admin found',
  })
  .input(
    z.object({
      admin_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .output(AdminSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdminsRemove = os
  .route({
    method: 'DELETE',
    path: '/admins/remove',
    tags: ['Admins'],
    summary: 'Remove an admin',
    description:
      "You can remove a single admin (teammate) from your workspace.\nRequires the `remove_admins` OAuth scope.\n\nThis removes the admin's access to the workspace. In most cases their\nwork is reassigned to the IDs given in the `reassign_*` parameters. In\nworkspaces with more than one seat type, no reassignment happens if the\nadmin has no seat, a Collaborator seat or a Lite seat.",
    successDescription: 'Successful response',
  })
  .input(
    z.object({
      admin_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      reassign_messages_admin_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      reassign_owner_admin_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      reassign_articles_author_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      reassign_conversations_admin_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      reassign_replies_teams: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.object({
              team_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ examples: [789] })
                .exactOptional(),
              assignee_id: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int(),
                )
                .meta({ examples: [456] })
                .exactOptional(),
            }),
          ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
