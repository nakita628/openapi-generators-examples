import { os } from '@orpc/server'
import { RegisterApplicationRevisionInputSchema } from '../components'

export const postXAmzTargetCodeDeploy20141006RegisterApplicationRevision = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.RegisterApplicationRevision',
    description: 'Registers with CodeDeploy a revision for the specified application.',
    successDescription: 'Success',
  })
  .input(RegisterApplicationRevisionInputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
