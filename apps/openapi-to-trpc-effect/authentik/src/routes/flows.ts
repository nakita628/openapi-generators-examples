import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          evaluate_on_plan: Schema.optionalKey(Schema.Boolean),
          fsb_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          invalid_response_action: Schema.optionalKey(
            InvalidResponseActionEnumSchema.annotate({
              description:
                'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.\n\n',
            }),
          ),
          order: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pbm_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          policies: Schema.optionalKey(Schema.Array(Schema.String.check(Schema.isUUID()))),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          re_evaluate_policies: Schema.optionalKey(Schema.Boolean),
          search: Schema.optionalKey(Schema.String),
          stage: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          target: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedFlowStageBindingListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsBindings: t.procedure
    .input(Schema.toStandardSchemaV1(FlowStageBindingRequestSchema))
    .output(Schema.toStandardSchemaV1(FlowStageBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsBindingsFsbUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ fsb_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(FlowStageBindingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFlowsBindingsFsbUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fsb_uuid: Schema.String.check(Schema.isUUID()),
          target: Schema.String.check(Schema.isUUID()),
          stage: Schema.String.check(Schema.isUUID()),
          evaluate_on_plan: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Evaluate policies during the Flow planning process.',
            }),
          ),
          re_evaluate_policies: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Evaluate policies when the Stage is presented to the user.',
            }),
          ),
          order: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-2147483648),
            Schema.isLessThanOrEqualTo(2147483647),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          invalid_response_action: Schema.optionalKey(
            InvalidResponseActionEnumSchema.annotate({
              description:
                'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlowStageBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFlowsBindingsFsbUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ fsb_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFlowsBindingsFsbUuid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fsb_uuid: Schema.String.check(Schema.isUUID()),
          target: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          stage: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          evaluate_on_plan: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Evaluate policies during the Flow planning process.',
            }),
          ),
          re_evaluate_policies: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Evaluate policies when the Stage is presented to the user.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          invalid_response_action: Schema.optionalKey(
            InvalidResponseActionEnumSchema.annotate({
              description:
                'Configure how the flow executor should handle an invalid response to a challenge. RETRY returns the error message and a similar challenge to the executor. RESTART restarts the flow from the beginning, and RESTART_WITH_CONTEXT restarts the flow while keeping the current context.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlowStageBindingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsBindingsFsbUuidUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ fsb_uuid: Schema.String.check(Schema.isUUID()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsExecutorFlowSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ flow_slug: Schema.String, query: Schema.String })),
    )
    .output(Schema.toStandardSchemaV1(ChallengeTypesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsExecutorFlowSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flow_slug: Schema.String,
          query: Schema.String,
          body: FlowChallengeResponseRequestSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChallengeTypesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInspectorFlowSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flow_slug: Schema.String })))
    .output(Schema.toStandardSchemaV1(FlowInspectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          denied_action: Schema.optionalKey(
            DeniedActionEnumSchema.annotate({
              description: 'Configure what should happen when a flow denies access to a user.\n\n',
            }),
          ),
          designation: Schema.optionalKey(
            FlowDesignationEnumSchema.annotate({
              description:
                'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.\n\n',
            }),
          ),
          flow_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          name: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          search: Schema.optionalKey(Schema.String),
          slug: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedFlowListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsInstances: t.procedure
    .input(Schema.toStandardSchemaV1(FlowRequestSchema))
    .output(Schema.toStandardSchemaV1(FlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFlowsInstancesSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Visible in the URL.' }),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          title: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Shown as the Title in Flow pages.' }),
          designation: FlowDesignationEnumSchema.annotate({
            description:
              'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
          }),
          background: Schema.optionalKey(
            Schema.String.annotate({ description: 'Background shown during execution' }),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          compatibility_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
            }),
          ),
          layout: Schema.optionalKey(FlowLayoutEnumSchema),
          denied_action: Schema.optionalKey(
            DeniedActionEnumSchema.annotate({
              description: 'Configure what should happen when a flow denies access to a user.',
            }),
          ),
          authentication: Schema.optionalKey(
            AuthenticationEnumSchema.annotate({
              description: 'Required level of authentication and authorization to access a flow.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFlowsInstancesSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchFlowsInstancesSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String.annotate({ description: 'Visible in the URL.' }),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          title: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ).annotate({ description: 'Shown as the Title in Flow pages.' }),
          ),
          designation: Schema.optionalKey(
            FlowDesignationEnumSchema.annotate({
              description:
                'Decides what this Flow is used for. For example, the Authentication flow is redirect to when an un-authenticated user visits authentik.',
            }),
          ),
          background: Schema.optionalKey(
            Schema.String.annotate({ description: 'Background shown during execution' }),
          ),
          policy_engine_mode: Schema.optionalKey(PolicyEngineModeSchema),
          compatibility_mode: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Enable compatibility mode, increases compatibility with password managers on mobile devices.',
            }),
          ),
          layout: Schema.optionalKey(FlowLayoutEnumSchema),
          denied_action: Schema.optionalKey(
            DeniedActionEnumSchema.annotate({
              description: 'Configure what should happen when a flow denies access to a user.',
            }),
          ),
          authentication: Schema.optionalKey(
            AuthenticationEnumSchema.annotate({
              description: 'Required level of authentication and authorization to access a flow.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugDiagram: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlowDiagramSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugExecute: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LinkSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFlowsInstancesSlugUsedBy: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ slug: Schema.String.annotate({ description: 'Visible in the URL.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(UsedBySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFlowsInstancesCacheClear: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getFlowsInstancesCacheInfo: t.procedure
    .output(Schema.toStandardSchemaV1(CacheSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
