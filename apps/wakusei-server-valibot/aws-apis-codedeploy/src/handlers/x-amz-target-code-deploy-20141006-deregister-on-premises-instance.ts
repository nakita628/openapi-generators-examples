import { os } from '@orpc/server'
import { DeregisterOnPremisesInstanceInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006DeregisterOnPremisesInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.DeregisterOnPremisesInstance',
    description: 'Deregisters an on-premises instance.',
    successDescription: 'Success',
  })
  .input(DeregisterOnPremisesInstanceInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
