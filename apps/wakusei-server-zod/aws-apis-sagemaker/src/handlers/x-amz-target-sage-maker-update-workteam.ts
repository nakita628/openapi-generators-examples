import { os } from '@orpc/server'
import { UpdateWorkteamRequestSchema, UpdateWorkteamResponseSchema } from '../components'

export const postXAmzTargetSageMakerUpdateWorkteam = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateWorkteam',
    description: 'Updates an existing work team with new member definitions or description.',
    successDescription: 'Success',
  })
  .input(UpdateWorkteamRequestSchema)
  .output(UpdateWorkteamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
