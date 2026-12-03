import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          evaluate_on_plan: v.boolean(),
          fsb_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          invalid_response_action: v.pipe(
            InvalidResponseActionEnumSchema,
            v.description(
              'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
            ),
          ),
          order: v.pipe(v.number(), v.integer()),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          pbm_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          policies: v.array(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
          policy_engine_mode: PolicyEngineModeSchema,
          re_evaluate_policies: v.boolean(),
          search: v.string(),
          stage: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          target: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        }),
      ),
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
    .input(
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(FlowStageBindingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFlowsBindingsFsbUuid: t.procedure
    .input(
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        target: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        stage: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        evaluate_on_plan: v.optional(
          v.pipe(v.boolean(), v.description('Evaluate policies during the Flow planning process.')),
        ),
        re_evaluate_policies: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Evaluate policies when the Stage is presented to the user.'),
          ),
        ),
        order: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        invalid_response_action: v.optional(
          v.pipe(
            InvalidResponseActionEnumSchema,
            v.description(
              'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
            ),
          ),
        ),
      }),
    )
    .output(FlowStageBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFlowsBindingsFsbUuid: t.procedure
    .input(
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFlowsBindingsFsbUuid: t.procedure
    .input(
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        target: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        stage: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        evaluate_on_plan: v.optional(
          v.pipe(v.boolean(), v.description('Evaluate policies during the Flow planning process.')),
        ),
        re_evaluate_policies: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Evaluate policies when the Stage is presented to the user.'),
          ),
        ),
        order: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        invalid_response_action: v.optional(
          v.pipe(
            InvalidResponseActionEnumSchema,
            v.description(
              'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
            ),
          ),
        ),
      }),
    )
    .output(FlowStageBindingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsBindingsFsbUuidUsedBy: t.procedure
    .input(
      v.object({
        fsb_uuid: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(v.array(UsedBySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsExecutorFlowSlug: t.procedure
    .input(v.object({ flow_slug: v.string(), query: v.string() }))
    .output(ChallengeTypesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsExecutorFlowSlug: t.procedure
    .input(
      v.object({
        flow_slug: v.string(),
        query: v.string(),
        body: FlowChallengeResponseRequestSchema,
      }),
    )
    .output(ChallengeTypesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInspectorFlowSlug: t.procedure
    .input(v.object({ flow_slug: v.string() }))
    .output(FlowInspectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstances: t.procedure
    .input(
      v.partial(
        v.object({
          denied_action: v.pipe(
            DeniedActionEnumSchema,
            v.description('Configure what should happen when a flow denies access to a user.\n\n'),
          ),
          designation: v.pipe(
            FlowDesignationEnumSchema,
            v.description(
              'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
            ),
          ),
          flow_uuid: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          name: v.string(),
          ordering: v.string(),
          page: v.pipe(v.number(), v.integer()),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          slug: v.string(),
        }),
      ),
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
    .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
    .output(FlowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFlowsInstancesSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Visible in the URL.')),
        name: v.pipe(v.string(), v.minCodePoints(1)),
        title: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Shown as the Title in Flow pages.'),
        ),
        designation: v.pipe(
          FlowDesignationEnumSchema,
          v.description(
            'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
          ),
        ),
        background: v.optional(
          v.pipe(v.string(), v.description('Background shown during execution')),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        compatibility_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
            ),
          ),
        ),
        layout: v.optional(FlowLayoutEnumSchema),
        denied_action: v.optional(
          v.pipe(
            DeniedActionEnumSchema,
            v.description('Configure what should happen when a flow denies access to a user.'),
          ),
        ),
        authentication: v.optional(
          v.pipe(
            AuthenticationEnumSchema,
            v.description('Required level of authentication and authorization to access a flow.'),
          ),
        ),
      }),
    )
    .output(FlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFlowsInstancesSlug: t.procedure
    .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFlowsInstancesSlug: t.procedure
    .input(
      v.object({
        slug: v.pipe(v.string(), v.description('Visible in the URL.')),
        name: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
        title: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1)),
            v.description('Shown as the Title in Flow pages.'),
          ),
        ),
        designation: v.optional(
          v.pipe(
            FlowDesignationEnumSchema,
            v.description(
              'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
            ),
          ),
        ),
        background: v.optional(
          v.pipe(v.string(), v.description('Background shown during execution')),
        ),
        policy_engine_mode: v.optional(PolicyEngineModeSchema),
        compatibility_mode: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
            ),
          ),
        ),
        layout: v.optional(FlowLayoutEnumSchema),
        denied_action: v.optional(
          v.pipe(
            DeniedActionEnumSchema,
            v.description('Configure what should happen when a flow denies access to a user.'),
          ),
        ),
        authentication: v.optional(
          v.pipe(
            AuthenticationEnumSchema,
            v.description('Required level of authentication and authorization to access a flow.'),
          ),
        ),
      }),
    )
    .output(FlowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugDiagram: t.procedure
    .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
    .output(FlowDiagramSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugExecute: t.procedure
    .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
    .output(LinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugExport: t.procedure
    .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
    .output(v.file())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugUsedBy: t.procedure
    .input(v.object({ slug: v.pipe(v.string(), v.description('Visible in the URL.')) }))
    .output(v.array(UsedBySchema))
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
