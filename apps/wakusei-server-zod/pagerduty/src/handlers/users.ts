import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      query: z.string().exactOptional(),
      'team_ids[]': z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()).refine((val) => new Set(val).size === val.length),
        )
        .exactOptional(),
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
      'include[]': z
        .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains'])
        .exactOptional(),
    }),
  )
  .output(z.intersection(PaginationSchema, z.object({ users: z.array(UserSchema) })))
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
    z.object({
      user: z.intersection(
        UserSchema,
        z.object({
          license: z
            .intersection(
              z.any().meta({ description: 'The License assigned to the User' }),
              LicenseReferenceSchema,
            )
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(z.object({ user: UserSchema }))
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
    z.object({
      id: z.string(),
      'include[]': z
        .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls'])
        .exactOptional(),
    }),
  )
  .output(z.object({ user: UserSchema }))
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
    z.object({
      id: z.string(),
      user: z.intersection(
        UserSchema,
        z.object({
          license: z
            .intersection(
              z.any().meta({ description: 'The License assigned to the User' }),
              LicenseReferenceSchema,
            )
            .exactOptional(),
        }),
      ),
    }),
  )
  .output(z.object({ user: UserSchema }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      contact_methods: z
        .array(
          z.xor([
            PhoneContactMethodSchema,
            PushContactMethodSchema,
            EmailContactMethodSchema,
            WhatsAppContactMethodSchema,
          ]),
        )
        .exactOptional(),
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
    z.object({
      id: z.string(),
      contact_method: z.xor([
        PhoneContactMethodSchema,
        PushContactMethodSchema,
        EmailContactMethodSchema,
        WhatsAppContactMethodSchema,
      ]),
    }),
  )
  .output(
    z.object({
      contact_method: z
        .xor([PhoneContactMethodSchema, PushContactMethodSchema, EmailContactMethodSchema])
        .exactOptional(),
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
  .input(z.object({ id: z.string(), contact_method_id: z.string() }))
  .output(
    z.object({
      contact_method: z
        .xor([PhoneContactMethodSchema, PushContactMethodSchema, EmailContactMethodSchema])
        .exactOptional(),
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
    z.object({
      id: z.string(),
      contact_method_id: z.string(),
      contact_method: z.xor([
        PhoneContactMethodSchema,
        PushContactMethodSchema,
        EmailContactMethodSchema,
        WhatsAppContactMethodSchema,
      ]),
    }),
  )
  .output(
    z.object({
      contact_method: z
        .xor([PhoneContactMethodSchema, PushContactMethodSchema, EmailContactMethodSchema])
        .exactOptional(),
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
  .input(z.object({ id: z.string(), contact_method_id: z.string() }))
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
    z.object({
      id: z.string(),
      delegation_type: z.enum(['mobile', 'web', 'integration']).exactOptional(),
      status: z.enum(['issued', 'revoked']).exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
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
  .input(z.object({ id: z.string(), delegation_id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ license: z.unknown() }))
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
    z.object({
      id: z.string(),
      'include[]': z.literal('contact_methods').exactOptional(),
      urgency: z.enum(['high', 'low', 'all']).exactOptional(),
    }),
  )
  .output(z.object({ notification_rules: z.array(NotificationRuleSchema) }))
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
  .input(z.object({ id: z.string(), notification_rule: NotificationRuleSchema }))
  .output(z.object({ notification_rule: NotificationRuleSchema }))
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
    z.object({
      id: z.string(),
      notification_rule_id: z.string(),
      'include[]': z.literal('contact_methods').exactOptional(),
    }),
  )
  .output(z.object({ notification_rule: NotificationRuleSchema }))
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
    z.object({
      id: z.string(),
      notification_rule_id: z.string(),
      notification_rule: NotificationRuleSchema,
    }),
  )
  .output(z.object({ notification_rule: NotificationRuleSchema.exactOptional() }))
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
  .input(z.object({ id: z.string(), notification_rule_id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ oncall_handoff_notification_rules: z.array(HandoffNotificationRuleSchema) }))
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
    z.object({ id: z.string(), oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
  )
  .output(z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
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
  .input(z.object({ id: z.string(), oncall_handoff_notification_rule_id: z.string() }))
  .output(z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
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
    z.object({
      id: z.string(),
      oncall_handoff_notification_rule_id: z.string(),
      oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
    }),
  )
  .output(
    z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema.exactOptional() }),
  )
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
  .input(z.object({ id: z.string(), oncall_handoff_notification_rule_id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(z.object({ user_sessions: z.array(UserSessionSchema) }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string(), type: z.string(), session_id: z.string() }))
  .output(z.object({ user_session: UserSessionSchema }))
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
  .input(z.object({ id: z.string(), type: z.string(), session_id: z.string() }))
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
  .input(z.object({ id: z.string(), 'include[]': z.literal('contact_methods').exactOptional() }))
  .output(
    z.object({ status_update_notification_rules: z.array(StatusUpdateNotificationRuleSchema) }),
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
    z.object({
      id: z.string(),
      status_update_notification_rule: StatusUpdateNotificationRuleSchema,
    }),
  )
  .output(z.object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }))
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
    z.object({
      id: z.string(),
      status_update_notification_rule_id: z.string(),
      'include[]': z.literal('contact_methods').exactOptional(),
    }),
  )
  .output(z.object({ notification_rule: StatusUpdateNotificationRuleSchema }))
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
    z.object({
      id: z.string(),
      status_update_notification_rule_id: z.string(),
      status_update_notification_rule: StatusUpdateNotificationRuleSchema,
    }),
  )
  .output(z.object({ notification_rule: StatusUpdateNotificationRuleSchema.exactOptional() }))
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
  .input(z.object({ id: z.string(), status_update_notification_rule_id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(
    z.object({
      private_url_key: z
        .string()
        .meta({ description: 'The newly generated private URL key for calendar feed URLs.' }),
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
    z.object({
      'include[]': z
        .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls'])
        .exactOptional(),
    }),
  )
  .output(z.object({ user: UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
