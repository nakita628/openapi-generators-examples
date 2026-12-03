import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      query: v.optional(v.string()),
      'team_ids[]': v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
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
      'include[]': v.optional(
        v.picklist(['contact_methods', 'notification_rules', 'teams', 'subdomains']),
      ),
    }),
  )
  .output(v.intersect([PaginationSchema, v.object({ users: v.array(UserSchema) })]))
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
    v.object({
      user: v.intersect([
        UserSchema,
        v.partial(
          v.object({
            license: v.intersect([
              v.pipe(v.any(), v.description('The License assigned to the User')),
              LicenseReferenceSchema,
            ]),
          }),
        ),
      ]),
    }),
  )
  .output(v.object({ user: UserSchema }))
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
    v.object({
      id: v.string(),
      'include[]': v.optional(
        v.picklist([
          'contact_methods',
          'notification_rules',
          'teams',
          'subdomains',
          'calendar_urls',
        ]),
      ),
    }),
  )
  .output(v.object({ user: UserSchema }))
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
    v.object({
      id: v.string(),
      user: v.intersect([
        UserSchema,
        v.partial(
          v.object({
            license: v.intersect([
              v.pipe(v.any(), v.description('The License assigned to the User')),
              LicenseReferenceSchema,
            ]),
          }),
        ),
      ]),
    }),
  )
  .output(v.object({ user: UserSchema }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(
    v.partial(
      v.object({
        contact_methods: v.array(
          v.union([
            PhoneContactMethodSchema,
            PushContactMethodSchema,
            EmailContactMethodSchema,
            WhatsAppContactMethodSchema,
          ]),
        ),
      }),
    ),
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
    v.object({
      id: v.string(),
      contact_method: v.union([
        PhoneContactMethodSchema,
        PushContactMethodSchema,
        EmailContactMethodSchema,
        WhatsAppContactMethodSchema,
      ]),
    }),
  )
  .output(
    v.partial(
      v.object({
        contact_method: v.union([
          PhoneContactMethodSchema,
          PushContactMethodSchema,
          EmailContactMethodSchema,
        ]),
      }),
    ),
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
  .input(v.object({ id: v.string(), contact_method_id: v.string() }))
  .output(
    v.partial(
      v.object({
        contact_method: v.union([
          PhoneContactMethodSchema,
          PushContactMethodSchema,
          EmailContactMethodSchema,
        ]),
      }),
    ),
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
    v.object({
      id: v.string(),
      contact_method_id: v.string(),
      contact_method: v.union([
        PhoneContactMethodSchema,
        PushContactMethodSchema,
        EmailContactMethodSchema,
        WhatsAppContactMethodSchema,
      ]),
    }),
  )
  .output(
    v.partial(
      v.object({
        contact_method: v.union([
          PhoneContactMethodSchema,
          PushContactMethodSchema,
          EmailContactMethodSchema,
        ]),
      }),
    ),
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
  .input(v.object({ id: v.string(), contact_method_id: v.string() }))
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
    v.object({
      id: v.string(),
      delegation_type: v.optional(v.picklist(['mobile', 'web', 'integration'])),
      status: v.optional(v.picklist(['issued', 'revoked'])),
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
  .input(v.object({ id: v.string(), delegation_id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ license: v.unknown() }))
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
    v.object({
      id: v.string(),
      'include[]': v.optional(v.literal('contact_methods')),
      urgency: v.optional(v.picklist(['high', 'low', 'all'])),
    }),
  )
  .output(v.object({ notification_rules: v.array(NotificationRuleSchema) }))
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
  .input(v.object({ id: v.string(), notification_rule: NotificationRuleSchema }))
  .output(v.object({ notification_rule: NotificationRuleSchema }))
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
    v.object({
      id: v.string(),
      notification_rule_id: v.string(),
      'include[]': v.optional(v.literal('contact_methods')),
    }),
  )
  .output(v.object({ notification_rule: NotificationRuleSchema }))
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
    v.object({
      id: v.string(),
      notification_rule_id: v.string(),
      notification_rule: NotificationRuleSchema,
    }),
  )
  .output(v.partial(v.object({ notification_rule: NotificationRuleSchema })))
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
  .input(v.object({ id: v.string(), notification_rule_id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ oncall_handoff_notification_rules: v.array(HandoffNotificationRuleSchema) }))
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
    v.object({ id: v.string(), oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
  )
  .output(v.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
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
  .input(v.object({ id: v.string(), oncall_handoff_notification_rule_id: v.string() }))
  .output(v.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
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
    v.object({
      id: v.string(),
      oncall_handoff_notification_rule_id: v.string(),
      oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
    }),
  )
  .output(v.partial(v.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })))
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
  .input(v.object({ id: v.string(), oncall_handoff_notification_rule_id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(v.object({ user_sessions: v.array(UserSessionSchema) }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), type: v.string(), session_id: v.string() }))
  .output(v.object({ user_session: UserSessionSchema }))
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
  .input(v.object({ id: v.string(), type: v.string(), session_id: v.string() }))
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
  .input(v.object({ id: v.string(), 'include[]': v.optional(v.literal('contact_methods')) }))
  .output(
    v.object({ status_update_notification_rules: v.array(StatusUpdateNotificationRuleSchema) }),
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
    v.object({
      id: v.string(),
      status_update_notification_rule: StatusUpdateNotificationRuleSchema,
    }),
  )
  .output(v.object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }))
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
    v.object({
      id: v.string(),
      status_update_notification_rule_id: v.string(),
      'include[]': v.optional(v.literal('contact_methods')),
    }),
  )
  .output(v.object({ notification_rule: StatusUpdateNotificationRuleSchema }))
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
    v.object({
      id: v.string(),
      status_update_notification_rule_id: v.string(),
      status_update_notification_rule: StatusUpdateNotificationRuleSchema,
    }),
  )
  .output(v.partial(v.object({ notification_rule: StatusUpdateNotificationRuleSchema })))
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
  .input(v.object({ id: v.string(), status_update_notification_rule_id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(
    v.object({
      private_url_key: v.pipe(
        v.string(),
        v.description('The newly generated private URL key for calendar feed URLs.'),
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
    v.object({
      'include[]': v.optional(
        v.picklist([
          'contact_methods',
          'notification_rules',
          'teams',
          'subdomains',
          'calendar_urls',
        ]),
      ),
    }),
  )
  .output(v.object({ user: UserSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
