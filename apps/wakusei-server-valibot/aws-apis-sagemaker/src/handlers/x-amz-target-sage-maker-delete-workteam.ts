import { os } from '@orpc/server'
import { DeleteWorkteamRequestSchema, DeleteWorkteamResponseSchema } from '../components'

export const postXAmzTargetSageMakerDeleteWorkteam = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteWorkteam',
    description: "Deletes an existing work team. This operation can't be undone.",
    successDescription: 'Success',
  })
  .input(DeleteWorkteamRequestSchema)
  .output(DeleteWorkteamResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
