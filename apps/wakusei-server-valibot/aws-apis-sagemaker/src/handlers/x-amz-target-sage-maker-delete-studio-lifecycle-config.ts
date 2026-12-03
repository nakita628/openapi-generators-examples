import { os } from '@orpc/server'
import { DeleteStudioLifecycleConfigRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteStudioLifecycleConfig = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteStudioLifecycleConfig',
    description:
      'Deletes the Studio Lifecycle Configuration. In order to delete the Lifecycle Configuration, there must be no running apps using the Lifecycle Configuration. You must also remove the Lifecycle Configuration from UserSettings in all Domains and UserProfiles.',
    successDescription: 'Success',
  })
  .input(DeleteStudioLifecycleConfigRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
