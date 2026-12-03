import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const teamsRouter = t.router({
  getTeams: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        query: z.string().exactOptional(),
      }),
    )
    .output(z.intersection(PaginationSchema, z.object({ teams: z.array(TeamSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTeams: t.procedure
    .input(z.object({ team: TeamSchema }))
    .output(z.object({ team: TeamSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsId: t.procedure
    .input(z.object({ id: z.string(), 'include[]': z.literal('privileges').exactOptional() }))
    .output(z.object({ team: TeamSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTeamsId: t.procedure
    .input(z.object({ id: z.string(), team: TeamSchema }))
    .output(z.object({ team: TeamSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsId: t.procedure
    .input(z.object({ reassignment_team: z.string().exactOptional(), id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdAuditRecords: t.procedure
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
  putTeamsIdEscalationPoliciesEscalationPolicyId: t.procedure
    .input(z.object({ id: z.string(), escalation_policy_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsIdEscalationPoliciesEscalationPolicyId: t.procedure
    .input(z.object({ id: z.string(), escalation_policy_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdMembers: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        total: z.boolean().default(false).exactOptional(),
        id: z.string(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTeamsIdNotificationSubscriptions: t.procedure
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
  postTeamsIdNotificationSubscriptions: t.procedure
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
  postTeamsIdNotificationSubscriptionsUnsubscribe: t.procedure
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
  putTeamsIdUsersUserId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTeamsIdUsersUserId: t.procedure
    .input(z.object({ id: z.string(), user_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
