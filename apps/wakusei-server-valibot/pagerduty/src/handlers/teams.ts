import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      query: v.optional(v.string()),
    }),
  )
  .output(v.intersect([PaginationSchema, v.object({ teams: v.array(TeamSchema) })]))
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
  .input(v.object({ team: TeamSchema }))
  .output(v.object({ team: TeamSchema }))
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
  .input(v.object({ id: v.string(), 'include[]': v.optional(v.literal('privileges')) }))
  .output(v.object({ team: TeamSchema }))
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
  .input(v.object({ id: v.string(), team: TeamSchema }))
  .output(v.object({ team: TeamSchema }))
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
  .input(v.object({ id: v.string(), reassignment_team: v.optional(v.string()) }))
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
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      cursor: v.optional(v.string()),
      since: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      until: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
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
  .input(v.object({ id: v.string(), escalation_policy_id: v.string() }))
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
  .input(v.object({ id: v.string(), escalation_policy_id: v.string() }))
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
    v.object({
      id: v.string(),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      total: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      'include[]': v.optional(v.literal('users')),
    }),
  )
  .output(
    v.intersect([
      PaginationSchema,
      v.partial(
        v.object({
          members: v.array(v.partial(v.object({ user: UserReferenceSchema, role: v.string() }))),
        }),
      ),
    ]),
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
  .input(v.object({ id: v.string() }))
  .output(
    v.intersect([
      PaginationSchema,
      v.object({
        subscriptions: v.array(
          v.partial(
            v.object({
              subscription: NotificationSubscriptionSchema,
              subscribable_name: v.pipe(
                v.nullable(v.string()),
                v.description('The name of the subscribable'),
              ),
            }),
          ),
        ),
      }),
    ]),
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
    v.object({
      id: v.string(),
      subscribables: v.pipe(
        v.array(NotificationSubscribableSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  )
  .output(
    v.partial(v.object({ subscriptions: v.array(NotificationSubscriptionWithContextSchema) })),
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
    v.object({
      id: v.string(),
      subscribables: v.pipe(
        v.array(NotificationSubscribableSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    }),
  )
  .output(
    v.object({
      deleted_count: v.number(),
      unauthorized_count: v.number(),
      non_existent_count: v.number(),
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
    v.object({
      id: v.string(),
      user_id: v.string(),
      role: v.optional(
        v.pipe(
          v.picklist(['observer', 'responder', 'manager']),
          v.description('The role of the user on the team.'),
        ),
      ),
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
  .input(v.object({ id: v.string(), user_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
