import { os } from '@orpc/server'
import { DeleteCustomActionTypeInputSchema } from '../components'

export const postXAmzTargetCodePipeline20150709DeleteCustomActionType = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType',
    description:
      '<p>Marks a custom action as deleted. <code>PollForJobs</code> for the custom action fails after the action is marked for deletion. Used for custom actions only.</p> <important> <p>To re-create a custom action after it has been deleted you must use a string in the version field that has never been used before. This string can be an incremented version number, for example. To restore a deleted custom action, use a JSON file that is identical to the deleted action, including the original string in the version field.</p> </important>',
    successDescription: 'Success',
  })
  .input(DeleteCustomActionTypeInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
