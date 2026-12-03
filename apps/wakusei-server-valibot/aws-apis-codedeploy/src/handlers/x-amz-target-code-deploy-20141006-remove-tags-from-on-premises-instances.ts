import { os } from '@orpc/server'
import { RemoveTagsFromOnPremisesInstancesInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006RemoveTagsFromOnPremisesInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.RemoveTagsFromOnPremisesInstances',
    description: 'Removes one or more tags from one or more on-premises instances.',
    successDescription: 'Success',
  })
  .input(RemoveTagsFromOnPremisesInstancesInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
