import { os } from '@orpc/server'
import { GetOnPremisesInstanceInputSchema, GetOnPremisesInstanceOutputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006GetOnPremisesInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.GetOnPremisesInstance',
    description: ' Gets information about an on-premises instance. ',
    successDescription: 'Success',
  })
  .input(GetOnPremisesInstanceInputSchema)
  .output(GetOnPremisesInstanceOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
