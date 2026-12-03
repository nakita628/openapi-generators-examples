import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const usersRouter = t.router({
  getUsers: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        'team_ids[]': z
          .array(z.string())
          .refine((val) => new Set(val).size === val.length)
          .exactOptional(),
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        'include[]': z
          .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains'])
          .exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ users: z.array(UserSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersId: t.procedure
    .input(
      z.object({
        id: z.string(),
        'include[]': z
          .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls'])
          .exactOptional(),
      }),
    )
    .output(z.object({ user: UserSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdAuditRecords: t.procedure
    .input(
      z.object({
        id: z.string(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
        since: z.iso.datetime({ offset: true }).exactOptional(),
        until: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(AuditRecordResponseSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdContactMethods: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdContactMethods: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdContactMethodsContactMethodId: t.procedure
    .input(z.object({ id: z.string(), contact_method_id: z.string() }))
    .output(
      z.object({
        contact_method: z
          .xor([PhoneContactMethodSchema, PushContactMethodSchema, EmailContactMethodSchema])
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdContactMethodsContactMethodId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdContactMethodsContactMethodId: t.procedure
    .input(z.object({ id: z.string(), contact_method_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOauthDelegations: t.procedure
    .input(
      z.object({
        id: z.string(),
        delegation_type: z.enum(['mobile', 'web', 'integration']).exactOptional(),
        status: z.enum(['issued', 'revoked']).exactOptional(),
        limit: z.int().exactOptional(),
        cursor: z.string().exactOptional(),
      }),
    )
    .output(UserOAuthDelegationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOauthDelegationsDelegationId: t.procedure
    .input(z.object({ id: z.string(), delegation_id: z.string() }))
    .output(OAuthDelegationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdLicense: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ license: z.unknown() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdNotificationRules: t.procedure
    .input(
      z.object({
        id: z.string(),
        'include[]': z.literal('contact_methods').exactOptional(),
        urgency: z.enum(['high', 'low', 'all']).exactOptional(),
      }),
    )
    .output(z.object({ notification_rules: z.array(NotificationRuleSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdNotificationRules: t.procedure
    .input(z.object({ id: z.string(), notification_rule: NotificationRuleSchema }))
    .output(z.object({ notification_rule: NotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdNotificationRulesNotificationRuleId: t.procedure
    .input(
      z.object({
        id: z.string(),
        notification_rule_id: z.string(),
        'include[]': z.literal('contact_methods').exactOptional(),
      }),
    )
    .output(z.object({ notification_rule: NotificationRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdNotificationRulesNotificationRuleId: t.procedure
    .input(
      z.object({
        id: z.string(),
        notification_rule_id: z.string(),
        notification_rule: NotificationRuleSchema,
      }),
    )
    .output(z.object({ notification_rule: NotificationRuleSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdNotificationRulesNotificationRuleId: t.procedure
    .input(z.object({ id: z.string(), notification_rule_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdNotificationSubscriptions: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdNotificationSubscriptions: t.procedure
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
        subscriptions: z.array(NotificationSubscriptionWithContextSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdNotificationSubscriptionsUnsubscribe: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOncallHandoffNotificationRules: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ oncall_handoff_notification_rules: z.array(HandoffNotificationRuleSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdOncallHandoffNotificationRules: t.procedure
    .input(
      z.object({ id: z.string(), oncall_handoff_notification_rule: HandoffNotificationRuleSchema }),
    )
    .output(z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: t.procedure
    .input(z.object({ id: z.string(), oncall_handoff_notification_rule_id: z.string() }))
    .output(z.object({ oncall_handoff_notification_rule: HandoffNotificationRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdOncallHandoffNotificationRulesOncallHandoffNotificationRuleId: t.procedure
    .input(z.object({ id: z.string(), oncall_handoff_notification_rule_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdSessions: t.procedure
    .input(z.object({ id: z.string() }))
    .output(z.object({ user_sessions: z.array(UserSessionSchema) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdSessions: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getUsersIdSessionsTypeSessionId: t.procedure
    .input(z.object({ id: z.string(), type: z.string(), session_id: z.string() }))
    .output(z.object({ user_session: UserSessionSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdSessionsTypeSessionId: t.procedure
    .input(z.object({ id: z.string(), type: z.string(), session_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStatusUpdateNotificationRules: t.procedure
    .input(z.object({ id: z.string(), 'include[]': z.literal('contact_methods').exactOptional() }))
    .output(
      z.object({ status_update_notification_rules: z.array(StatusUpdateNotificationRuleSchema) }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdStatusUpdateNotificationRules: t.procedure
    .input(
      z.object({
        id: z.string(),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(z.object({ status_update_notification_rule: StatusUpdateNotificationRuleSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: t.procedure
    .input(
      z.object({
        id: z.string(),
        status_update_notification_rule_id: z.string(),
        'include[]': z.literal('contact_methods').exactOptional(),
      }),
    )
    .output(z.object({ notification_rule: StatusUpdateNotificationRuleSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: t.procedure
    .input(
      z.object({
        id: z.string(),
        status_update_notification_rule_id: z.string(),
        status_update_notification_rule: StatusUpdateNotificationRuleSchema,
      }),
    )
    .output(z.object({ notification_rule: StatusUpdateNotificationRuleSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteUsersIdStatusUpdateNotificationRulesStatusUpdateNotificationRuleId: t.procedure
    .input(z.object({ id: z.string(), status_update_notification_rule_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postUsersIdRegeneratePrivateUrlKey: t.procedure
    .input(z.object({ id: z.string() }))
    .output(
      z.object({
        private_url_key: z
          .string()
          .meta({ description: 'The newly generated private URL key for calendar feed URLs.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUsersMe: t.procedure
    .input(
      z.object({
        'include[]': z
          .enum(['contact_methods', 'notification_rules', 'teams', 'subdomains', 'calendar_urls'])
          .exactOptional(),
      }),
    )
    .output(z.object({ user: UserSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
