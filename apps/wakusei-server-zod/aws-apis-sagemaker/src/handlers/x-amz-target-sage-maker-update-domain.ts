import { os } from '@orpc/server'
import { UpdateDomainRequestSchema, UpdateDomainResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateDomain = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateDomain',
    description: 'Updates the default settings for new user profiles in the domain.',
    successDescription: 'Success',
  })
  .input(UpdateDomainRequestSchema)
  .output(UpdateDomainResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
