import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      admin_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      created_at_after: v.optional(v.string()),
      created_at_before: v.optional(v.string()),
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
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
  .input(
    v.object({
      display_avatar: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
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
    v.object({
      admin_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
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
    v.object({
      admin_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      reassign_messages_admin_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      reassign_owner_admin_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      reassign_articles_author_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      reassign_conversations_admin_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      reassign_replies_teams: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.partial(
              v.object({
                team_id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.metadata({ examples: [789] }),
                ),
                assignee_id: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.metadata({ examples: [456] }),
                ),
              }),
            ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
