import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AuthenticationEnumSchema,
  CacheSchema,
  ChallengeTypesSchema,
  DeniedActionEnumSchema,
  FlowChallengeResponseRequestSchema,
  FlowDesignationEnumSchema,
  FlowDiagramSchema,
  FlowInspectionSchema,
  FlowLayoutEnumSchema,
  FlowRequestSchema,
  FlowSchema,
  FlowStageBindingRequestSchema,
  FlowStageBindingSchema,
  InvalidResponseActionEnumSchema,
  LinkSchema,
  PaginatedFlowListSchema,
  PaginatedFlowStageBindingListSchema,
  PolicyEngineModeSchema,
  UsedBySchema,
} from '../components'

const t = initTRPC.create()

export const flowsRouter = t.router({
  getFlowsBindings: t.procedure
    .input(
      z.object({
        evaluate_on_plan: z.boolean().exactOptional(),
        fsb_uuid: z.uuid().exactOptional(),
        invalid_response_action: InvalidResponseActionEnumSchema.meta({
          description:
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
        }).exactOptional(),
        order: z.int().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        pbm_uuid: z.uuid().exactOptional(),
        policies: z.array(z.uuid()).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        re_evaluate_policies: z.boolean().exactOptional(),
        search: z.string().exactOptional(),
        stage: z.uuid().exactOptional(),
        target: z.uuid().exactOptional(),
      }),
    )
    .output(PaginatedFlowStageBindingListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsBindings: t.procedure
    .input(FlowStageBindingRequestSchema)
    .output(FlowStageBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsBindingsFsbUuid: t.procedure
    .input(z.object({ fsb_uuid: z.uuid() }))
    .output(FlowStageBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFlowsBindingsFsbUuid: t.procedure
    .input(
      z.object({
        fsb_uuid: z.uuid(),
        target: z.uuid(),
        stage: z.uuid(),
        evaluate_on_plan: z
          .boolean()
          .meta({ description: 'Evaluate policies during the Flow planning process.' })
          .exactOptional(),
        re_evaluate_policies: z
          .boolean()
          .meta({ description: 'Evaluate policies when the Stage is presented to the user.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        invalid_response_action: InvalidResponseActionEnumSchema.meta({
          description:
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
        }).exactOptional(),
      }),
    )
    .output(FlowStageBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFlowsBindingsFsbUuid: t.procedure.input(z.object({ fsb_uuid: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchFlowsBindingsFsbUuid: t.procedure
    .input(
      z.object({
        fsb_uuid: z.uuid(),
        target: z.uuid().exactOptional(),
        stage: z.uuid().exactOptional(),
        evaluate_on_plan: z
          .boolean()
          .meta({ description: 'Evaluate policies during the Flow planning process.' })
          .exactOptional(),
        re_evaluate_policies: z
          .boolean()
          .meta({ description: 'Evaluate policies when the Stage is presented to the user.' })
          .exactOptional(),
        order: z.int().min(-2147483648).max(2147483647).exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        invalid_response_action: InvalidResponseActionEnumSchema.meta({
          description:
            'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
        }).exactOptional(),
      }),
    )
    .output(FlowStageBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsBindingsFsbUuidUsedBy: t.procedure
    .input(z.object({ fsb_uuid: z.uuid() }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsExecutorFlowSlug: t.procedure
    .input(z.object({ flow_slug: z.string(), query: z.string() }))
    .output(ChallengeTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsExecutorFlowSlug: t.procedure
    .input(
      z.object({
        flow_slug: z.string(),
        query: z.string(),
        body: FlowChallengeResponseRequestSchema,
      }),
    )
    .output(ChallengeTypesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInspectorFlowSlug: t.procedure
    .input(z.object({ flow_slug: z.string() }))
    .output(FlowInspectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstances: t.procedure
    .input(
      z.object({
        denied_action: DeniedActionEnumSchema.meta({
          description: 'Configure what should happen when a flow denies access to a user.\n\n',
        }).exactOptional(),
        designation: FlowDesignationEnumSchema.meta({
          description:
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
        }).exactOptional(),
        flow_uuid: z.uuid().exactOptional(),
        name: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page: z.int().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        slug: z.string().exactOptional(),
      }),
    )
    .output(PaginatedFlowListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsInstances: t.procedure
    .input(FlowRequestSchema)
    .output(FlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlug: t.procedure
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(FlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFlowsInstancesSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Visible in the URL.' }),
        name: z.string().min(1),
        title: z.string().min(1).meta({ description: 'Shown as the Title in Flow pages.' }),
        designation: FlowDesignationEnumSchema.meta({
          description:
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
        }),
        background: z
          .string()
          .meta({ description: 'Background shown during execution' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        compatibility_mode: z
          .boolean()
          .meta({
            description:
              'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
          })
          .exactOptional(),
        layout: FlowLayoutEnumSchema.exactOptional(),
        denied_action: DeniedActionEnumSchema.meta({
          description: 'Configure what should happen when a flow denies access to a user.',
        }).exactOptional(),
        authentication: AuthenticationEnumSchema.meta({
          description: 'Required level of authentication and authorization to access a flow.',
        }).exactOptional(),
      }),
    )
    .output(FlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFlowsInstancesSlug: t.procedure
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFlowsInstancesSlug: t.procedure
    .input(
      z.object({
        slug: z.string().meta({ description: 'Visible in the URL.' }),
        name: z.string().min(1).exactOptional(),
        title: z
          .string()
          .min(1)
          .meta({ description: 'Shown as the Title in Flow pages.' })
          .exactOptional(),
        designation: FlowDesignationEnumSchema.meta({
          description:
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
        }).exactOptional(),
        background: z
          .string()
          .meta({ description: 'Background shown during execution' })
          .exactOptional(),
        policy_engine_mode: PolicyEngineModeSchema.exactOptional(),
        compatibility_mode: z
          .boolean()
          .meta({
            description:
              'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
          })
          .exactOptional(),
        layout: FlowLayoutEnumSchema.exactOptional(),
        denied_action: DeniedActionEnumSchema.meta({
          description: 'Configure what should happen when a flow denies access to a user.',
        }).exactOptional(),
        authentication: AuthenticationEnumSchema.meta({
          description: 'Required level of authentication and authorization to access a flow.',
        }).exactOptional(),
      }),
    )
    .output(FlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugDiagram: t.procedure
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(FlowDiagramSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugExecute: t.procedure
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(LinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugExport: t.procedure
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(z.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugUsedBy: t.procedure
    .input(z.object({ slug: z.string().meta({ description: 'Visible in the URL.' }) }))
    .output(z.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsInstancesCacheClear: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFlowsInstancesCacheInfo: t.procedure.output(CacheSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
