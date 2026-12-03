import { os } from '@orpc/server'
import { CreateLocationInputSchema, CreateLocationOutputSchema } from '../components'

export const postXAmzTargetGameLiftCreateLocation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=GameLift.CreateLocation',
    description: 'Creates a custom location for use in an Anywhere fleet.',
    successDescription: 'Success',
  })
  .input(CreateLocationInputSchema)
  .output(CreateLocationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
