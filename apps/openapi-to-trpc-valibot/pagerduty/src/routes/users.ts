import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      v.object({
        query: v.optional(v.string()),
        'team_ids[]': v.optional(
          v.pipe(
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        total: v.optional(v.boolean(), false),
        'include[]': v.optional(
          v.picklist(['contact_methods', 'notification_rules', 'teams', 'subdomains']),
        ),
      }),
    )
    .output(v.intersect([PaginationSchema, v.object({ users: v.array(UserSchema) })]))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdAuditRecords: t.procedure
    .input(
      v.object({
        id: v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer())),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdContactMethods: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdContactMethods: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdContactMethodsContactMethodId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdContactMethodsContactMethodId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdContactMethodsContactMethodId: t.procedure
    .input(v.object({ id: v.string(), contact_method_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOauthDelegations: t.procedure
    .input(
      v.object({
        id: v.string(),
        delegation_type: v.optional(v.picklist(['mobile', 'web', 'integration'])),
        status: v.optional(v.picklist(['issued', 'revoked'])),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        cursor: v.optional(v.string()),
      }),
    )
    .output(UserOAuthDelegationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOauthDelegationsDelegationId: t.procedure
    .input(v.object({ id: v.string(), delegation_id: v.string() }))
    .output(OAuthDelegationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLicense: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ license: v.unknown() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdNotificationRules: t.procedure
    .input(
      v.object({
        id: v.string(),
        'include[]': v.optional(v.literal('contact_methods')),
        urgency: v.optional(v.picklist(['high', 'low', 'all'])),
      }),
    )
    .output(v.object({ notification_rules: v.array(NotificationRuleSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdNotificationRules: t.procedure
    .input(v.object({ id: v.string(), notification_rule: NotificationRuleSchema }))
    .output(v.object({ notification_rule: NotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdNotificationRulesNotificationRuleId: t.procedure
    .input(
      v.object({
        id: v.string(),
        notification_rule_id: v.string(),
        'include[]': v.optional(v.literal('contact_methods')),
      }),
    )
    .output(v.object({ notification_rule: NotificationRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdNotificationRulesNotificationRuleId: t.procedure
    .input(
      v.object({
        id: v.string(),
        notification_rule_id: v.string(),
        notification_rule: NotificationRuleSchema,
      }),
    )
    .output(v.partial(v.object({ notification_rule: NotificationRuleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdNotificationRulesNotificationRuleId: t.procedure
    .input(v.object({ id: v.string(), notification_rule_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdNotificationSubscriptions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdNotificationSubscriptions: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdNotificationSubscriptionsUnsubscribe: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOncallHandoffNotificationRules: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ oncall_handoff_notification_rules: v.array(HandoffNotificationRuleSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdOncallHandoffNotificationRules: t.procedure
    .input(
      v.object({ id: v.string(), oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
    )
    .output(v.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: t.procedure
    .input(v.object({ id: v.string(), oncall_handoff_notification_rule_id: v.string() }))
    .output(v.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: t.procedure
    .input(
      v.object({
        id: v.string(),
        oncall_handoff_notification_rule_id: v.string(),
        oncall_handoff_notification_rule: HandoffNotificationRuleSchema,
      }),
    )
    .output(
      v.partial(v.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: t.procedure
    .input(v.object({ id: v.string(), oncall_handoff_notification_rule_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdSessions: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.object({ user_sessions: v.array(UserSessionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdSessions: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdSessionsTypeSessionId: t.procedure
    .input(v.object({ id: v.string(), type: v.string(), session_id: v.string() }))
    .output(v.object({ user_session: UserSessionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdSessionsTypeSessionId: t.procedure
    .input(v.object({ id: v.string(), type: v.string(), session_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStatusUpdateNotificationRules: t.procedure
    .input(v.object({ id: v.string(), 'include[]': v.optional(v.literal('contact_methods')) }))
    .output(
      v.object({ status_update_notification_rules: v.array(StatusUpdateNotificationRuleSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdStatusUpdateNotificationRules: t.procedure
    .input(
      v.object({
        id: v.string(),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(v.object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: t.procedure
    .input(
      v.object({
        id: v.string(),
        status_update_notification_rule_id: v.string(),
        'include[]': v.optional(v.literal('contact_methods')),
      }),
    )
    .output(v.object({ notification_rule: StatusUpdateNotificationRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: t.procedure
    .input(
      v.object({
        id: v.string(),
        status_update_notification_rule_id: v.string(),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(v.partial(v.object({ notification_rule: StatusUpdateNotificationRuleSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: t.procedure
    .input(v.object({ id: v.string(), status_update_notification_rule_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdRegeneratePrivateUrlKey: t.procedure
    .input(v.object({ id: v.string() }))
    .output(
      v.object({
        private_url_key: v.pipe(
          v.string(),
          v.description('The newly generated private URL key for calendar feed URLs.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure
    .input(
      v.partial(
        v.object({
          'include[]': v.picklist([
            'contact_methods',
            'notification_rules',
            'teams',
            'subdomains',
            'calendar_urls',
          ]),
        }),
      ),
    )
    .output(v.object({ user: UserSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
