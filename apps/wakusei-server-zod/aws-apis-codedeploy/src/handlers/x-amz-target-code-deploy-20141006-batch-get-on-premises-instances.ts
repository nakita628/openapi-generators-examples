import { os } from '@orpc/server'
import {
  BatchGetOnPremisesInstancesInputSchema,
  BatchGetOnPremisesInstancesOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006BatchGetOnPremisesInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetOnPremisesInstances',
    description:
      'Gets information about one or more on-premises instances. The maximum number of on-premises instances that can be returned is 25.',
    successDescription: 'Success',
  })
  .input(BatchGetOnPremisesInstancesInputSchema)
  .output(BatchGetOnPremisesInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
