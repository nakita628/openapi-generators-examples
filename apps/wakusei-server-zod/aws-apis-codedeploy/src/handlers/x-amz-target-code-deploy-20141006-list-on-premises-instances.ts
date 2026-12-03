import { os } from '@orpc/server'
import {
  ListOnPremisesInstancesInputSchema,
  ListOnPremisesInstancesOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006ListOnPremisesInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.ListOnPremisesInstances',
    description:
      '<p>Gets a list of names for one or more on-premises instances.</p> <p>Unless otherwise specified, both registered and deregistered on-premises instance names are listed. To list only registered or deregistered on-premises instance names, use the registration status parameter.</p>',
    successDescription: 'Success',
  })
  .input(ListOnPremisesInstancesInputSchema)
  .output(ListOnPremisesInstancesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
