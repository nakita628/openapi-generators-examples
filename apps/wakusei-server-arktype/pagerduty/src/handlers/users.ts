import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AuditRecordResponseSchemaSchema,
  EmailContactMethodSchema,
  HandoffNotificationRuleSchema,
  LicenseReferenceSchema,
  NotificationRuleSchema,
  NotificationSubscribableSchema,
  NotificationSubscriptionSchema,
  NotificationSubscriptionWithContextSchema,
  OAuthDelegationSchema,
  PaginationSchema,
  PhoneContactMethodSchema,
  PushContactMethodSchema,
  StatusUpdateNotificationRuleSchema,
  UserOAuthDelegationsSchema,
  UserSchema,
  UserSessionSchema,
  WhatsAppContactMethodSchema,
} from '../components'

export const getUsers = os
  .route({
    method: 'GET',
    path: '/users',
    tags: ['Users'],
    summary: 'List users',
    description:
      'List users of your PagerDuty account, optionally filtered by a search query.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
    successDescription: 'A paginated array of users.',
  })
  .input(
    type({
      'query?': type('string'),
      'team_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include[]?': type("'contact_methods' | 'notification_rules' | 'teams' | 'subdomains'"),
    }),
  )
  .output(type(PaginationSchema).and(type({ users: type(UserSchema).array() })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({
    method: 'POST',
    path: '/users',
    tags: ['Users'],
    summary: 'Create a user',
    description:
      'Create a new user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
    successStatus: 201,
    successDescription: 'The user that was created.',
  })
  .input(
    type({
      user: type(UserSchema).and(
        type({
          'license?': type(type('unknown').describe('The License assigned to the User')).and(
            LicenseReferenceSchema,
          ),
        }),
      ),
    }),
  )
  .output(type({ user: UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({
    method: 'GET',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Get a user',
    description:
      'Get details about an existing user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
    successDescription: 'The user requested.',
  })
  .input(
    type({
      id: type('string'),
      'include[]?': type(
        "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains' | 'calendar_urls'",
      ),
    }),
  )
  .output(type({ user: UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({
    method: 'PUT',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Update a user',
    description:
      'Update an existing user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
    successDescription: 'The user that was updated.',
  })
  .input(
    type({
      id: type('string'),
      user: type(UserSchema).and(
        type({
          'license?': type(type('unknown').describe('The License assigned to the User')).and(
            LicenseReferenceSchema,
          ),
        }),
      ),
    }),
  )
  .output(type({ user: UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Delete a user',
    description:
      'Remove an existing user.\n\nReturns 400 if the user has assigned incidents unless your [pricing plan](https://www.pagerduty.com/pricing) has the `offboarding` feature and the account is [configured](https://support.pagerduty.com/docs/offboarding#section-additional-configurations) appropriately.\n\nNote that the incidents reassignment process is asynchronous and has no guarantee to complete before the api call return.\n\n[*Learn more about `offboarding` feature*](https://support.pagerduty.com/docs/offboarding).\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
    successStatus: 204,
    successDescription: 'The user was deleted successfully.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdAuditRecords = os
  .route({
    method: 'GET',
    path: '/users/{id}/audit/records',
    tags: ['Users'],
    summary: 'List audit records for a user',
    description:
      'The response will include audit records with changes that are made to the identified user not changes made by the identified user.\n\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
    successDescription: 'Records matching the query criteria.',
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(AuditRecordResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdContactMethods = os
  .route({
    method: 'GET',
    path: '/users/{id}/contact_methods',
    tags: ['Users'],
    summary: "List a user's contact methods",
    description:
      'List contact methods of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n',
    successDescription: 'A list of contact methods.',
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      'contact_methods?': type(
        type(
          type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
            EmailContactMethodSchema,
          ),
        ).or(WhatsAppContactMethodSchema),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdContactMethods = os
  .route({
    method: 'POST',
    path: '/users/{id}/contact_methods',
    tags: ['Users'],
    summary: 'Create a user contact method',
    description:
      'Create a new contact method for the User.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n',
    successStatus: 201,
    successDescription: 'The contact method that was created.',
  })
  .input(
    type({
      id: type('string'),
      contact_method: type(
        type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
          EmailContactMethodSchema,
        ),
      ).or(WhatsAppContactMethodSchema),
    }),
  )
  .output(
    type({
      'contact_method?': type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
        EmailContactMethodSchema,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdContactMethodsContactMethodId = os
  .route({
    method: 'GET',
    path: '/users/{id}/contact_methods/{contact_method_id}',
    tags: ['Users'],
    summary: "Get a user's contact method",
    description:
      "Get details about a User's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n",
    successDescription: "The user's contact method requested.",
  })
  .input(type({ id: type('string'), contact_method_id: type('string') }))
  .output(
    type({
      'contact_method?': type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
        EmailContactMethodSchema,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdContactMethodsContactMethodId = os
  .route({
    method: 'PUT',
    path: '/users/{id}/contact_methods/{contact_method_id}',
    tags: ['Users'],
    summary: "Update a user's contact method",
    description:
      "Update a User's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
    successDescription: "The user's contact method that was updated.",
  })
  .input(
    type({
      id: type('string'),
      contact_method_id: type('string'),
      contact_method: type(
        type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
          EmailContactMethodSchema,
        ),
      ).or(WhatsAppContactMethodSchema),
    }),
  )
  .output(
    type({
      'contact_method?': type(type(PhoneContactMethodSchema).or(PushContactMethodSchema)).or(
        EmailContactMethodSchema,
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdContactMethodsContactMethodId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/contact_methods/{contact_method_id}',
    tags: ['Users'],
    summary: "Delete a user's contact method",
    description:
      "Remove a user's contact method.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
    successStatus: 204,
    successDescription: 'The contact method was deleted successfully.',
  })
  .input(type({ id: type('string'), contact_method_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdOauthDelegations = os
  .route({
    method: 'GET',
    path: '/users/{id}/oauth_delegations',
    tags: ['Users'],
    summary: "List a user's delegations",
    description:
      'Get a list of OAuth delegations for a specific user.\n\nThis endpoint replaces the deprecated `/users/{id}/sessions` endpoint.\n\n**Required OAuth Scope:** For Scoped OAuth requests, this operation requires the `oauth_delegations.read` scope.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
    successDescription: 'Delegations retrieved sucessfully',
  })
  .input(
    type({
      id: type('string'),
      'delegation_type?': type("'mobile' | 'web' | 'integration'"),
      'status?': type("'issued' | 'revoked'"),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
    }),
  )
  .output(UserOAuthDelegationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdOauthDelegationsDelegationId = os
  .route({
    method: 'GET',
    path: '/users/{id}/oauth_delegations/{delegation_id}',
    tags: ['Users'],
    summary: "Get a user's delegation",
    description:
      'Get details about a specific OAuth delegation.\n\nThis endpoint replaces the deprecated `/users/{id}/sessions/{session_id}` endpoint.\n\n**Required OAuth Scope:** For Scoped OAuth requests, this operation requires the `oauth_delegations.read` scope.\n\nScoped OAuth requires: `oauth_delegations.read`\n',
    successDescription: 'Delegation retrieved successfully',
  })
  .input(type({ id: type('string'), delegation_id: type('string') }))
  .output(OAuthDelegationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdLicense = os
  .route({
    method: 'GET',
    path: '/users/{id}/license',
    tags: ['Users'],
    summary: 'Get the License allocated to a User',
    description: 'Get the License allocated to a User\n\nScoped OAuth requires: `licenses.read`\n',
    successDescription: 'The License allocated to the User',
  })
  .input(type({ id: type('string') }))
  .output(type({ license: 'unknown' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdNotificationRules = os
  .route({
    method: 'GET',
    path: '/users/{id}/notification_rules',
    tags: ['Users'],
    summary: "List a user's notification rules",
    description:
      'List notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n',
    successDescription: 'A list of notification rules.',
  })
  .input(
    type({
      id: type('string'),
      'include[]?': type("'contact_methods'"),
      'urgency?': type("'high' | 'low' | 'all'"),
    }),
  )
  .output(type({ notification_rules: type(NotificationRuleSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdNotificationRules = os
  .route({
    method: 'POST',
    path: '/users/{id}/notification_rules',
    tags: ['Users'],
    summary: 'Create a user notification rule',
    description:
      'Create a new notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n',
    successStatus: 201,
    successDescription: 'The notification rule that was created.',
  })
  .input(type({ id: type('string'), notification_rule: NotificationRuleSchema }))
  .output(type({ notification_rule: NotificationRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdNotificationRulesNotificationRuleId = os
  .route({
    method: 'GET',
    path: '/users/{id}/notification_rules/{notification_rule_id}',
    tags: ['Users'],
    summary: "Get a user's notification rule",
    description:
      "Get details about a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.read`\n",
    successDescription: "The user's notification rule requested.",
  })
  .input(
    type({
      id: type('string'),
      notification_rule_id: type('string'),
      'include[]?': type("'contact_methods'"),
    }),
  )
  .output(type({ notification_rule: NotificationRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdNotificationRulesNotificationRuleId = os
  .route({
    method: 'PUT',
    path: '/users/{id}/notification_rules/{notification_rule_id}',
    tags: ['Users'],
    summary: "Update a user's notification rule",
    description:
      "Update a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
    successDescription: "The user's notification rule that was updated.",
  })
  .input(
    type({
      id: type('string'),
      notification_rule_id: type('string'),
      notification_rule: NotificationRuleSchema,
    }),
  )
  .output(type({ 'notification_rule?': NotificationRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdNotificationRulesNotificationRuleId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/notification_rules/{notification_rule_id}',
    tags: ['Users'],
    summary: "Delete a user's notification rule",
    description:
      "Remove a user's notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:contact_methods.write`\n",
    successStatus: 204,
    successDescription: 'The notification rule was deleted successfully.',
  })
  .input(type({ id: type('string'), notification_rule_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdNotificationSubscriptions = os
  .route({
    method: 'GET',
    path: '/users/{id}/notification_subscriptions',
    tags: ['Users'],
    summary: 'List Notification Subscriptions',
    description:
      'Retrieve a list of Notification Subscriptions the given User has.\n\n<!-- theme: warning -->\n> Users must be added through `POST /users/{id}/notification_subscriptions` to be returned from this endpoint.\n\nScoped OAuth requires: `subscribers.read`\n',
  })
  .input(type({ id: type('string') }))
  .output(
    type(PaginationSchema).and(
      type({
        subscriptions: type(
          type({
            'subscription?': NotificationSubscriptionSchema,
            'subscribable_name?': type('string | null').describe('The name of the subscribable'),
          }),
        ).array(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdNotificationSubscriptions = os
  .route({
    method: 'POST',
    path: '/users/{id}/notification_subscriptions',
    tags: ['Users'],
    summary: 'Create Notification Subcriptions',
    description:
      'Create new Notification Subscriptions for the given User.\n\nScoped OAuth requires: `subscribers.write`\n',
  })
  .input(
    type({
      id: type('string'),
      subscribables: type(type(NotificationSubscribableSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(type({ 'subscriptions?': type(NotificationSubscriptionWithContextSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdNotificationSubscriptionsUnsubscribe = os
  .route({
    method: 'POST',
    path: '/users/{id}/notification_subscriptions/unsubscribe',
    tags: ['Users'],
    summary: 'Remove Notification Subscriptions',
    description:
      'Unsubscribe the given User from Notifications on the matching Subscribable entities.\n\nScoped OAuth requires: `subscribers.write`\n',
  })
  .input(
    type({
      id: type('string'),
      subscribables: type(type(NotificationSubscribableSchema).array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    }),
  )
  .output(
    type({ deleted_count: 'number', unauthorized_count: 'number', non_existent_count: 'number' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdOncallHandoffNotificationRules = os
  .route({
    method: 'GET',
    path: '/users/{id}/oncall_handoff_notification_rules',
    tags: ['Users'],
    summary: "List a User's Handoff Notification Rules",
    description:
      'List Handoff Notification Rules of your PagerDuty User.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
    successDescription: 'A list of Handoff Notification Rules.',
  })
  .input(type({ id: type('string') }))
  .output(type({ oncall_handoff_notification_rules: type(HandoffNotificationRuleSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdOncallHandoffNotificationRules = os
  .route({
    method: 'POST',
    path: '/users/{id}/oncall_handoff_notification_rules',
    tags: ['Users'],
    summary: 'Create a User Handoff Notification Rule',
    description:
      'Create a new Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
    successStatus: 201,
    successDescription: 'The Handoff Notification Rule that was created.',
  })
  .input(
    type({ id: type('string'), oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
  )
  .output(type({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId = os
  .route({
    method: 'GET',
    path: '/users/{id}/oncall_handoff_notification_rules/{oncall_handoff_notification_rule_id}',
    tags: ['Users'],
    summary: "Get a user's handoff notification rule",
    description:
      "Get details about a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n",
    successDescription: "The user's handoff notification rule requested.",
  })
  .input(type({ id: type('string'), oncall_handoff_notification_rule_id: type('string') }))
  .output(type({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId = os
  .route({
    method: 'PUT',
    path: '/users/{id}/oncall_handoff_notification_rules/{oncall_handoff_notification_rule_id}',
    tags: ['Users'],
    summary: "Update a User's Handoff Notification Rule",
    description:
      "Update a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
    successDescription: "The User's Handoff Notification Rule that was updated.",
  })
  .input(
    type({
      id: type('string'),
      oncall_handoff_notification_rule_id: type('string'),
      oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
    }),
  )
  .output(type({ 'oncall_handoff_notification_rule?': HandoffNotificationRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/oncall_handoff_notification_rules/{oncall_handoff_notification_rule_id}',
    tags: ['Users'],
    summary: "Delete a User's Handoff Notification rule",
    description:
      "Remove a User's Handoff Notification Rule.\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
    successStatus: 204,
    successDescription: 'The handoff notification rule was deleted successfully.',
  })
  .input(type({ id: type('string'), oncall_handoff_notification_rule_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdSessions = os
  .route({
    method: 'GET',
    path: '/users/{id}/sessions',
    tags: ['Users'],
    summary: "List a user's active sessions",
    description:
      '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated, please use the [List OAuth Delegations endpoint](https://developer.pagerduty.com/api-reference/4f8e257df4468-list-a-user-s-delegations) instead.\n\nList active sessions of a PagerDuty user.\n\nBeginning November 2021, active sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.read`\n',
    deprecated: true,
    successDescription: "A list of the user's active sessions.",
  })
  .input(type({ id: type('string') }))
  .output(type({ user_sessions: type(UserSessionSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdSessions = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/sessions',
    tags: ['Users'],
    summary: 'Delete all user sessions',
    description:
      '<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nDelete all user sessions.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nIf you are interested in deleting mobile app sessions, refer to the Delete OAuth Delegations endpoint.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.write`\n',
    deprecated: true,
    successStatus: 204,
    successDescription: 'The user sessions were all deleted successfully.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdSessionsTypeSessionId = os
  .route({
    method: 'GET',
    path: '/users/{id}/sessions/{type}/{session_id}',
    tags: ['Users'],
    summary: "Get a user's session",
    description:
      "<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated, please use the [Get OAuth Delegation endpoint](https://developer.pagerduty.com/api-reference/3e32112cd7324-get-a-user-s-delegation) instead.\nGet details about a user's session.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.read`\n",
    deprecated: true,
    successDescription: "The user's session requested.",
  })
  .input(type({ id: type('string'), type: type('string'), session_id: type('string') }))
  .output(type({ user_session: UserSessionSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdSessionsTypeSessionId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/sessions/{type}/{session_id}',
    tags: ['Users'],
    summary: "Delete a user's session",
    description:
      "<!-- theme: warning -->\n> ### Deprecated\n> This endpoint is deprecated as OAuth token revocation is now synchronous. Please use the [DELETE /oauth_delegations endpoint](https://developer.pagerduty.com/api-reference/ad1161db75db1-delete-all-o-auth-delegations) instead.\n\nDelete a user's session.\n\nBeginning November 2021, user sessions no longer includes newly issued OAuth tokens.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users:sessions.write`\n",
    deprecated: true,
    successStatus: 204,
    successDescription: 'The user session was deleted successfully.',
  })
  .input(type({ id: type('string'), type: type('string'), session_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdStatusUpdateNotificationRules = os
  .route({
    method: 'GET',
    path: '/users/{id}/status_update_notification_rules',
    tags: ['Users'],
    summary: "List a user's status update notification rules",
    description:
      'List status update notification rules of your PagerDuty user.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n',
    successDescription: 'A list of status update notification rules.',
  })
  .input(type({ id: type('string'), 'include[]?': type("'contact_methods'") }))
  .output(
    type({ status_update_notification_rules: type(StatusUpdateNotificationRuleSchema).array() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdStatusUpdateNotificationRules = os
  .route({
    method: 'POST',
    path: '/users/{id}/status_update_notification_rules',
    tags: ['Users'],
    summary: 'Create a user status update notification rule',
    description:
      'Create a new status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n',
    successStatus: 201,
    successDescription: 'The status update notification rule that was created.',
  })
  .input(
    type({
      id: type('string'),
      status_update_notification_rule: StatusUpdateNotificationRuleSchema,
    }),
  )
  .output(type({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId = os
  .route({
    method: 'GET',
    path: '/users/{id}/status_update_notification_rules/{status_update_notification_rule_id}',
    tags: ['Users'],
    summary: "Get a user's status update notification rule",
    description:
      "Get details about a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.read`\n",
    successDescription: "The user's status update notification rule requested.",
  })
  .input(
    type({
      id: type('string'),
      status_update_notification_rule_id: type('string'),
      'include[]?': type("'contact_methods'"),
    }),
  )
  .output(type({ notification_rule: StatusUpdateNotificationRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId = os
  .route({
    method: 'PUT',
    path: '/users/{id}/status_update_notification_rules/{status_update_notification_rule_id}',
    tags: ['Users'],
    summary: "Update a user's status update notification rule",
    description:
      "Update a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
    successDescription: "The user's status update notification rule that was updated.",
  })
  .input(
    type({
      id: type('string'),
      status_update_notification_rule_id: type('string'),
      status_update_notification_rule: StatusUpdateNotificationRuleSchema,
    }),
  )
  .output(type({ 'notification_rule?': StatusUpdateNotificationRuleSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}/status_update_notification_rules/{status_update_notification_rule_id}',
    tags: ['Users'],
    summary: "Delete a user's status update notification rule",
    description:
      "Remove a user's status update notification rule.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
    successStatus: 204,
    successDescription: 'The status update notification rule was deleted successfully.',
  })
  .input(type({ id: type('string'), status_update_notification_rule_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdRegeneratePrivateUrlKey = os
  .route({
    method: 'POST',
    path: '/users/{id}/regenerate_private_url_key',
    tags: ['Users'],
    summary: "Regenerate a user's calendar feed URL key",
    description:
      "Regenerate the private URL key used to construct a user's personal iCal calendar feed URLs\n(`http_cal_url` and `web_cal_url`). The old key is immediately invalidated; callers should\nupdate any stored feed subscriptions with the new key.\n\nA user may only regenerate their own key. Account admins may regenerate on behalf of any user.\n\nThe calendar feed URLs act as bearer credentials: anyone with the URL can read that user's\non-call calendar without further authentication. Rotate the key here whenever a URL may\nhave been exposed (for example, if it was shared outside the intended audience or if an\nadmin with `can_update_user` retrieved it via `GET /users/{id}?include[]=calendar_urls`).\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and\nother data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n\nScoped OAuth requires: `users.write`\n",
    successDescription: "The user's new private URL key.",
  })
  .input(type({ id: type('string') }))
  .output(
    type({
      private_url_key: type('string').describe(
        'The newly generated private URL key for calendar feed URLs.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersMe = os
  .route({
    method: 'GET',
    path: '/users/me',
    tags: ['Users'],
    summary: 'Get the current user',
    description:
      'Get details about the current user.\n\nThis endpoint can only be used with a [user-level API key](https://support.pagerduty.com/docs/using-the-api#section-generating-a-personal-rest-api-key) or a key generated through an OAuth flow. This will not work if the request is made with an account-level access token.\n\nUsers are members of a PagerDuty account that have the ability to interact with Incidents and other data on the account.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#users)\n',
    successDescription: 'The requesting user.',
  })
  .input(
    type({
      'include[]?': type(
        "'contact_methods' | 'notification_rules' | 'teams' | 'subdomains' | 'calendar_urls'",
      ),
    }),
  )
  .output(type({ user: UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
