import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  PublicApprovalStageRuleRequestSchema,
  PublicGovernanceValidationRulesSchema,
  PublicObjectApprovalStatusSchema,
  PublicPipelineRulesSchema,
  PublicPipelineStagePermissionsSchema,
  PublicStagePermissionRequestSchema,
} from '../components'

export const getCrmPipelinesRules202609ObjectTypeIdPipelineId = os
  .route({
    method: 'GET',
    path: '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
    tags: ['Basic'],
    summary: 'Retrieve rules',
    description:
      'Retrieve the rules associated with a specific pipeline in your HubSpot account. This endpoint allows you to access governance validation rules and approval stages for the specified pipeline. It is useful for understanding the constraints and approval processes applied to the pipeline.',
    successDescription: 'successful operation',
  })
  .input(type({ objectTypeId: type('string'), pipelineId: type('string') }))
  .output(PublicPipelineRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmPipelinesRules202609ObjectTypeIdPipelineId = os
  .route({
    method: 'PUT',
    path: '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
    tags: ['Basic'],
    summary: 'Update rules (Replace)',
    description:
      'Update the rules for a specific pipeline in your HubSpot account. This endpoint allows you to modify governance validation rules and approval stages associated with a pipeline. It requires specifying the object type and pipeline identifiers.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectTypeId: type('string'),
      pipelineId: type('string'),
      'approvalStage?': PublicApprovalStageRuleRequestSchema,
      governanceValidationRules: PublicGovernanceValidationRulesSchema,
    }),
  )
  .output(PublicPipelineRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCrmPipelinesRules202609ObjectTypeIdPipelineId = os
  .route({
    method: 'DELETE',
    path: '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
    tags: ['Basic'],
    summary: 'Delete',
    description:
      'Delete a specific set of pipeline rules associated with a given object type and pipeline ID in your HubSpot account. This operation is useful for removing obsolete or incorrect rules from a pipeline. Ensure that the objectTypeId and pipelineId are correctly specified to avoid unintended deletions.',
    successStatus: 204,
    successDescription: 'No content',
  })
  .input(type({ objectTypeId: type('string'), pipelineId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCrmPipelinesRules202609ObjectTypeIdPipelineId = os
  .route({
    method: 'PATCH',
    path: '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}',
    tags: ['Basic'],
    summary: 'Update rules (Partial)',
    description:
      'Update the rules for a specific pipeline within a given object type in HubSpot. This operation allows you to modify governance validation rules and approval stages for the specified pipeline. It is useful for maintaining or altering the workflow rules associated with your pipelines.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectTypeId: type('string'),
      pipelineId: type('string'),
      'approvalStage?': type({}).describe(
        'A rule that defines the approval process for a specific pipeline stage. It is defined using the PublicApprovalStageRuleRequest schema.',
      ),
      'noBackwardsMovementRule?': type({}).describe(
        'A rule that prevents moving backwards in the pipeline stages. It is defined using the PublicSequenceValidationRule schema.',
      ),
      'noSkippingStagesRule?': type({}).describe(
        'A rule that prevents skipping stages in the pipeline. It is defined using the PublicSequenceValidationRule schema.',
      ),
      'objectCreationRule?': type({}).describe(
        'A rule that specifies conditions for object creation within the pipeline. It is defined using the PublicObjectCreationRule schema.',
      ),
    }),
  )
  .output(PublicPipelineRulesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsStart = os
  .route({
    method: 'POST',
    path: '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/approvals/start',
    tags: ['Advanced'],
    summary: 'Start Approval',
    description:
      'Initiate the approval process for a specific pipeline within a given object type. This endpoint is useful for triggering approval workflows that are associated with pipeline stages, ensuring that the necessary approvals are obtained before proceeding with further actions in the pipeline.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectTypeId: type('string'),
      pipelineId: type('string'),
      objectId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The unique identifier of the object for which the approval request is being created. It is an integer formatted as int64.',
        ),
    }),
  )
  .output(PublicObjectApprovalStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelinesRules202609ObjectTypeIdPipelineIdApprovalsObjectId = os
  .route({
    method: 'GET',
    path: '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/approvals/{objectId}',
    tags: ['Basic'],
    summary: 'Retrieve Approval',
    description:
      'Retrieve the approval status of a specific object within a pipeline. This endpoint is useful for checking the current approval state of an object, which can be critical in workflows that require validation or authorization steps.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      objectTypeId: type('string'),
      pipelineId: type('string'),
    }),
  )
  .output(PublicObjectApprovalStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions = os
  .route({
    method: 'GET',
    path: '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/stage-edit-permissions',
    tags: ['Basic'],
    summary: 'Retrieve permissions',
    description:
      'Retrieve the stage edit permissions for a specific pipeline in your HubSpot account. This endpoint allows you to view the permissions set for editing stages within a given pipeline, identified by its object type and pipeline ID. This can be useful for managing access and ensuring that only authorized users can modify pipeline stages.',
    successDescription: 'successful operation',
  })
  .input(type({ objectTypeId: type('string'), pipelineId: type('string') }))
  .output(PublicPipelineStagePermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCrmPipelinesRules202609ObjectTypeIdPipelineIdStageEditPermissions = os
  .route({
    method: 'PUT',
    path: '/crm/pipelines-rules/2026-09/{objectTypeId}/{pipelineId}/stage-edit-permissions',
    tags: ['Basic'],
    summary: 'Update permissions',
    description:
      'Update the stage edit permissions for a specific pipeline in your HubSpot account. This endpoint allows you to modify which users or teams have access to edit stages within a specified pipeline. It is useful for managing access control and ensuring that only authorized personnel can make changes to the pipeline stages.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      objectTypeId: type('string'),
      pipelineId: type('string'),
      stages: type(PublicStagePermissionRequestSchema)
        .array()
        .describe(
          'An array of stage permission requests, each defined by the PublicStagePermissionRequest schema. This property specifies the permissions to be updated for each stage in the pipeline.',
        ),
    }),
  )
  .output(PublicPipelineStagePermissionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
