import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  PublicApprovalStageRuleRequestSchema,
  PublicGovernanceValidationRulesSchema,
  PublicObjectApprovalStatusSchema,
  PublicPipelineRulesSchema,
  PublicPipelineStagePermissionsSchema,
  PublicStagePermissionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const crmRouter = t.router({
  getCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicPipelineRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        approvalStage: v.optional(PublicApprovalStageRuleRequestSchema),
        governanceValidationRules: PublicGovernanceValidationRulesSchema,
      }),
    )
    .output(PublicPipelineRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        approvalStage: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description(
              'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        noBackwardsMovementRule: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description(
              'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        noSkippingStagesRule: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description(
              'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        objectCreationRule: v.optional(
          v.pipe(
            v.partial(v.object({})),
            v.description(
              'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
      }),
    )
    .output(PublicPipelineRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStart: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        objectId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicObjectApprovalStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectId: t.procedure
    .input(
      v.object({
        objectId: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.metadata({ examples: [null] }),
        ),
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicObjectApprovalStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
      }),
    )
    .output(PublicPipelineStagePermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions: t.procedure
    .input(
      v.object({
        objectTypeId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        pipelineId: v.pipe(v.string(), v.metadata({ examples: [null] })),
        stages: v.pipe(
          v.array(PublicStagePermissionRequestSchema),
          v.description(
            'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    )
    .output(PublicPipelineStagePermissionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
