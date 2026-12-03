import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AgentGrantRequestCreateRequestSchema,
  AgentGrantRequestCreatedSchema,
  GrantRequestCreateRequestSchema,
  GrantRequestSchema,
  LinkSchema,
  NotificationModeEnumSchema,
  PaginatedGrantRequestListSchema,
  PaginatedRequestRuleBindingListSchema,
  PaginatedRequestRuleChildBindingListSchema,
  PaginatedRequestRuleListSchema,
  PolicyEngineModeSchema,
  RequestRuleBindingRequestSchema,
  RequestRuleBindingSchema,
  RequestRuleChildBindingRequestSchema,
  RequestRuleChildBindingSchema,
  RequestRuleRequestSchema,
  RequestRuleSchema,
  RequestStatusSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const requestsRouter = t.router({
  getRequestsGrantRequests: t.procedure
    .input(
      z.object({
        agent_owner: z.int().exactOptional(),
        created_by: z.int().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        status: RequestStatusSchema.exactOptional(),
      }),
    )
    .output(PaginatedGrantRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsGrantRequests: t.procedure
    .input(GrantRequestCreateRequestSchema)
    .output(LinkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsGrantRequestsUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(GrantRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsGrantRequestsUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRequestsGrantRequestsUuidFulfill: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        data: z.record(z.string(), z.any()).exactOptional(),
        status: RequestStatusSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsGrantRequestsUuidRevoke: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsGrantRequestsAgent: t.procedure
    .input(AgentGrantRequestCreateRequestSchema)
    .output(AgentGrantRequestCreatedSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsGrantRequestsPendingReview: t.procedure
    .input(
      z.object({
        agent_owner: z.int().exactOptional(),
        created_by: z.int().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        status: RequestStatusSchema.exactOptional(),
      }),
    )
    .output(PaginatedGrantRequestListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleBindings: t.procedure
    .input(
      z.object({
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        rule: z.uuid().exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedRequestRuleBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsRuleBindings: t.procedure
    .input(RequestRuleBindingRequestSchema)
    .output(RequestRuleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleBindingsUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(RequestRuleBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestsRuleBindingsUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        rule: z.uuid(),
        target: z.uuid(),
        expiry_pending: z
          .string()
          .min(1)
          .meta({
            description:
              'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
          })
          .exactOptional(),
        expiry_granted_max: z
          .string()
          .min(1)
          .meta({
            description: 'The maximum duration a grant approved against this binding can last.',
          })
          .exactOptional(),
      }),
    )
    .output(RequestRuleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsRuleBindingsUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRequestsRuleBindingsUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        rule: z.uuid().exactOptional(),
        target: z.uuid().exactOptional(),
        expiry_pending: z
          .string()
          .min(1)
          .meta({
            description:
              'How long a request against this binding stays pending before it automatically lapses if not approved or denied.',
          })
          .exactOptional(),
        expiry_granted_max: z
          .string()
          .min(1)
          .meta({
            description: 'The maximum duration a grant approved against this binding can last.',
          })
          .exactOptional(),
      }),
    )
    .output(RequestRuleBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleBindingsUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleChildBindings: t.procedure
    .input(
      z.object({
        binding: z.uuid().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        target: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedRequestRuleChildBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsRuleChildBindings: t.procedure
    .input(RequestRuleChildBindingRequestSchema)
    .output(RequestRuleChildBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleChildBindingsUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(RequestRuleChildBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestsRuleChildBindingsUuid: t.procedure
    .input(z.object({ uuid: z.uuid(), binding: z.uuid(), target: z.uuid() }))
    .output(RequestRuleChildBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsRuleChildBindingsUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchRequestsRuleChildBindingsUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        binding: z.uuid().exactOptional(),
        target: z.uuid().exactOptional(),
      }),
    )
    .output(RequestRuleChildBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRuleChildBindingsUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRules: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        request_flow__slug: z.string().exactOptional(),
        search: z.string().exactOptional(),
      }),
    )
    .output(PaginatedRequestRuleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestsRules: t.procedure
    .input(RequestRuleRequestSchema)
    .output(RequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRulesUuid: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(RequestRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestsRulesUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        name: z.string().min(1),
        notification_transports: z.array(z.uuid()).exactOptional(),
        notification_mode: NotificationModeEnumSchema.exactOptional(),
        min_reviewers: z.int().min(0).max(32767).exactOptional(),
        min_reviewers_is_per_group: z.boolean().exactOptional(),
        request_flow: z.uuid().nullable().exactOptional(),
      }),
    )
    .output(RequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestsRulesUuid: t.procedure.input(z.object({ uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchRequestsRulesUuid: t.procedure
    .input(
      z.object({
        uuid: z.uuid(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        name: z.string().min(1).exactOptional(),
        notification_transports: z.array(z.uuid()).exactOptional(),
        notification_mode: NotificationModeEnumSchema.exactOptional(),
        min_reviewers: z.int().min(0).max(32767).exactOptional(),
        min_reviewers_is_per_group: z.boolean().exactOptional(),
        request_flow: z.uuid().nullable().exactOptional(),
      }),
    )
    .output(RequestRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestsRulesUuidUsedBy: t.procedure
    .input(z.object({ uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
