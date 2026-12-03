import { os } from '@orpc/server'
import { UpdateAgentRequestSchema, UpdateAgentResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceUpdateAgent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.UpdateAgent',
    description: 'Updates the name of an agent.',
    successDescription: 'Success',
  })
  .input(UpdateAgentRequestSchema)
  .output(UpdateAgentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
