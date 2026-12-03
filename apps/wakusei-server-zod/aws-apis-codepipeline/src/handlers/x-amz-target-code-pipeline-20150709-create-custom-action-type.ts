import { os } from '@orpc/server'
import {
  CreateCustomActionTypeInputSchema,
  CreateCustomActionTypeOutputSchema,
} from '../components'

export const postXAmzTargetCodePipeline20150709CreateCustomActionType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.CreateCustomActionType',
    description:
      'Creates a new custom action that can be used in all pipelines associated with the Amazon Web Services account. Only used for custom actions.',
    successDescription: 'Success',
  })
  .input(CreateCustomActionTypeInputSchema)
  .output(CreateCustomActionTypeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
