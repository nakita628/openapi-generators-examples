import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicPipelineRulesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        approvalStage: PublicApprovalStageRuleRequestSchema.exactOptional(),
        governanceValidationRules: PublicGovernanceValidationRulesSchema,
      }),
    )
    .output(PublicPipelineRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        approvalStage: z
          .object({})
          .meta({
            description:
              'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
            examples: [null],
          })
          .exactOptional(),
        noBackwardsMovementRule: z
          .object({})
          .meta({
            description:
              'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
            examples: [null],
          })
          .exactOptional(),
        noSkippingStagesRule: z
          .object({})
          .meta({
            description:
              'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
            examples: [null],
          })
          .exactOptional(),
        objectCreationRule: z
          .object({})
          .meta({
            description:
              'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
            examples: [null],
          })
          .exactOptional(),
      }),
    )
    .output(PublicPipelineRulesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStart: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        objectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
            examples: [null],
          }),
      }),
    )
    .output(PublicObjectApprovalStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectId: t.procedure
    .input(
      z.object({
        objectId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicObjectApprovalStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
      }),
    )
    .output(PublicPipelineStagePermissionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions: t.procedure
    .input(
      z.object({
        objectTypeId: z.string().meta({ examples: [null] }),
        pipelineId: z.string().meta({ examples: [null] }),
        stages: z
          .array(PublicStagePermissionRequestSchema)
          .meta({
            description:
              'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
            examples: [null],
          }),
      }),
    )
    .output(PublicPipelineStagePermissionsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
