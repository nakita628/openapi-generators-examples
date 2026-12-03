import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicPipelineRulesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          approvalStage: Schema.optionalKey(PublicApprovalStageRuleRequestSchema),
          governanceValidationRules: PublicGovernanceValidationRulesSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicPipelineRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCrmPipelinesRules202609ObjectTypeIdPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          approvalStage: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
              jsonSchemaExamples: [null],
            }),
          ),
          noBackwardsMovementRule: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
              jsonSchemaExamples: [null],
            }),
          ),
          noSkippingStagesRule: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
              jsonSchemaExamples: [null],
            }),
          ),
          objectCreationRule: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
              jsonSchemaExamples: [null],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicPipelineRulesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          objectId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
              jsonSchemaExamples: [null],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicObjectApprovalStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectId: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({ jsonSchemaExamples: [null] }),
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicObjectApprovalStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicPipelineStagePermissionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          objectTypeId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          pipelineId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
          stages: Schema.Array(PublicStagePermissionRequestSchema).annotate({
            description:
              'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
            jsonSchemaExamples: [null],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicPipelineStagePermissionsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
