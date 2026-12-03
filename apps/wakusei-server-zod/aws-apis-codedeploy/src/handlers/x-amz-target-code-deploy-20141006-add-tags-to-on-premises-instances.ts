import { os } from '@orpc/server'
import { AddTagsToOnPremisesInstancesInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006AddTagsToOnPremisesInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.AddTagsToOnPremisesInstances',
    description: 'Adds tags to on-premises instances.',
    successDescription: 'Success',
  })
  .input(AddTagsToOnPremisesInstancesInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
