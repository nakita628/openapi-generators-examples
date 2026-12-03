import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AuditRecordResponseSchemaSchema,
  NotificationSubscribableSchema,
  NotificationSubscriptionSchema,
  NotificationSubscriptionWithContextSchema,
  PaginationSchema,
  TeamSchema,
  UserReferenceSchema,
} from '../components'

export const getTeams = os
  .route({
    method: 'GET',
    path: '/teams',
    tags: ['Teams'],
    summary: 'List teams',
    description:
      'List teams of your PagerDuty account, optionally filtered by a search query.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
    successDescription: 'A paginated array of teams.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      query: z.string().exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ teams: z.array(TeamSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeams = os
  .route({
    method: 'POST',
    path: '/teams',
    tags: ['Teams'],
    summary: 'Create a team',
    description:
      'Create a new Team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
    successStatus: 201,
    successDescription: 'The team that was created.',
  })
  .input(z.object({ team: TeamSchema }))
  .output(z.object({ team: TeamSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsId = os
  .route({
    method: 'GET',
    path: '/teams/{id}',
    tags: ['Teams'],
    summary: 'Get a team',
    description:
      'Get details about an existing team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
    successDescription: 'The team requested.',
  })
  .input(z.object({ id: z.string(), 'include[]': z.literal('privileges').exactOptional() }))
  .output(z.object({ team: TeamSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsId = os
  .route({
    method: 'PUT',
    path: '/teams/{id}',
    tags: ['Teams'],
    summary: 'Update a team',
    description:
      'Update an existing team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
    successDescription: 'The team that was updated.',
  })
  .input(z.object({ id: z.string(), team: TeamSchema }))
  .output(z.object({ team: TeamSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsId = os
  .route({
    method: 'DELETE',
    path: '/teams/{id}',
    tags: ['Teams'],
    summary: 'Delete a team',
    description:
      'Remove an existing team.\n\nSucceeds only if the team has no associated Escalation Policies, Services, Schedules and Subteams.\n\nAll associated unresovled incidents will be reassigned to another team (if specified) or will loose team association, thus becoming account-level (with visibility implications).\n\nNote that the incidents reassignment process is asynchronous and has no guarantee to complete before the API call return.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
    successStatus: 204,
    successDescription: 'The team was deleted successfully.',
  })
  .input(z.object({ id: z.string(), reassignment_team: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsIdAuditRecords = os
  .route({
    method: 'GET',
    path: '/teams/{id}/audit/records',
    tags: ['Teams'],
    summary: 'List audit records for a team',
    description:
      'The returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
    successDescription: 'Records matching the query criteria.',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      since: z.iso.datetime({ offset: true }).exactOptional(),
      until: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(AuditRecordResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsIdEscalationPoliciesEscalationPolicyId = os
  .route({
    method: 'PUT',
    path: '/teams/{id}/escalation_policies/{escalation_policy_id}',
    tags: ['Teams'],
    summary: 'Add an escalation policy to a team',
    description:
      'Add an escalation policy to a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
    successStatus: 204,
    successDescription: 'The escalation policy was added to the team.',
  })
  .input(z.object({ id: z.string(), escalation_policy_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsIdEscalationPoliciesEscalationPolicyId = os
  .route({
    method: 'DELETE',
    path: '/teams/{id}/escalation_policies/{escalation_policy_id}',
    tags: ['Teams'],
    summary: 'Remove an escalation policy from a team',
    description:
      'Remove an escalation policy from a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
    successStatus: 204,
    successDescription: 'The escalation policy was removed from the team.',
  })
  .input(z.object({ id: z.string(), escalation_policy_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsIdMembers = os
  .route({
    method: 'GET',
    path: '/teams/{id}/members',
    tags: ['Teams'],
    summary: 'List members of a team',
    description:
      'Get information about members on a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.read`\n',
    successDescription: 'A paginated array of users within the requested team.',
  })
  .input(
    z.object({
      id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      total: z.stringbool().default(false).exactOptional(),
      'include[]': z.literal('users').exactOptional(),
    }),
  )
  .output(
    z.intersection(
      PaginationSchema,
      z.object({
        members: z
          .array(
            z.object({
              user: UserReferenceSchema.exactOptional(),
              role: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTeamsIdNotificationSubscriptions = os
  .route({
    method: 'GET',
    path: '/teams/{id}/notification_subscriptions',
    tags: ['Teams'],
    summary: 'List Team Notification Subscriptions',
    description:
      'Retrieve a list of Notification Subscriptions the given Team has.\n\n<!-- theme: warning -->\n> Teams must be added through `POST /teams/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
  })
  .input(z.object({ id: z.string() }))
  .output(
    z.intersection(
      PaginationSchema,
      z.object({
        subscriptions: z.array(
          z.object({
            subscription: NotificationSubscriptionSchema.exactOptional(),
            subscribable_name: z
              .string()
              .nullable()
              .meta({ description: 'The name of the subscribable' })
              .exactOptional(),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsIdNotificationSubscriptions = os
  .route({
    method: 'POST',
    path: '/teams/{id}/notification_subscriptions',
    tags: ['Teams'],
    summary: 'Create Team Notification Subscriptions',
    description:
      'Create new Notification Subscriptions for the given Team.\n\nScoped OAuth requires: `subscribers.write`\n',
  })
  .input(
    z.object({
      id: z.string(),
      subscribables: z
        .array(NotificationSubscribableSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    }),
  )
  .output(
    z.object({ subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTeamsIdNotificationSubscriptionsUnsubscribe = os
  .route({
    method: 'POST',
    path: '/teams/{id}/notification_subscriptions/unsubscribe',
    tags: ['Teams'],
    description:
      'Unsubscribe the given Team from Notifications on the matching Subscribable entities.\n\nScoped OAuth requires: `subscribers.write`\n',
  })
  .input(
    z.object({
      id: z.string(),
      subscribables: z
        .array(NotificationSubscribableSchema)
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    }),
  )
  .output(
    z.object({
      deleted_count: z.number(),
      unauthorized_count: z.number(),
      non_existent_count: z.number(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTeamsIdUsersUserId = os
  .route({
    method: 'PUT',
    path: '/teams/{id}/users/{user_id}',
    tags: ['Teams'],
    summary: 'Add a user to a team',
    description:
      'Add a user to a team. Attempting to add a user with the `read_only_user` role will return a 400 error.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
    successStatus: 204,
    successDescription: 'The user was added to the team.',
  })
  .input(
    z.object({
      id: z.string(),
      user_id: z.string(),
      role: z
        .enum(['observer', 'responder', 'manager'])
        .meta({ description: 'The role of the user on the team.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTeamsIdUsersUserId = os
  .route({
    method: 'DELETE',
    path: '/teams/{id}/users/{user_id}',
    tags: ['Teams'],
    summary: 'Remove a user from a team',
    description:
      'Remove a user from a team.\n\nA team is a collection of Users and Escalation Policies that represent a group of people within an organization.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#teams)\n\nScoped OAuth requires: `teams.write`\n',
    successStatus: 204,
    successDescription: 'The user was removed to the team.',
  })
  .input(z.object({ id: z.string(), user_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
