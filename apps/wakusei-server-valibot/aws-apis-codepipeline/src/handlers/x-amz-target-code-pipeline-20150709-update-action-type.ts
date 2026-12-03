import { os } from '@orpc/server'
import { UpdateActionTypeInputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709UpdateActionType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.UpdateActionType',
    description:
      'Updates an action type that was created with any supported integration model, where the action type is to be used by customers of the action type provider. Use a JSON file with the action definition and <code>UpdateActionType</code> to provide the full structure.',
    successDescription: 'Success',
  })
  .input(UpdateActionTypeInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
