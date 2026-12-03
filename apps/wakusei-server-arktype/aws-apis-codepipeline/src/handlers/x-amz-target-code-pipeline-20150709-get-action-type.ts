import { os } from '@orpc/server'
import { GetActionTypeInputSchema, GetActionTypeOutputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709GetActionType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.GetActionType',
    description:
      'Returns information about an action type created for an external provider, where the action is to be used by customers of the external provider. The action can be created with any supported integration model.',
    successDescription: 'Success',
  })
  .input(GetActionTypeInputSchema)
  .output(GetActionTypeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
