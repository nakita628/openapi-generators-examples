import { os } from '@orpc/server'
import {
  GetLineageGroupPolicyRequestSchema,
  GetLineageGroupPolicyResponseSchema,
} from '../components'

export const postXAmzTargetSageMakerGetLineageGroupPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.GetLineageGroupPolicy',
    description: 'The resource policy for the lineage group.',
    successDescription: 'Success',
  })
  .input(GetLineageGroupPolicyRequestSchema)
  .output(GetLineageGroupPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
