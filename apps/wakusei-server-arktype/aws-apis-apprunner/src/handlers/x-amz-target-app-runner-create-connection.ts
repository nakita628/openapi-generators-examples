import { os } from '@orpc/server'
import { CreateConnectionRequestSchema, CreateConnectionResponseSchema } from '../components'

export const postXAmzTargetAppRunnerCreateConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AppRunner.CreateConnection',
    description:
      '<p>Create an App Runner connection resource. App Runner requires a connection resource when you create App Runner services that access private repositories from certain third-party providers. You can share a connection across multiple services.</p> <p>A connection resource is needed to access GitHub repositories. GitHub requires a user interface approval process through the App Runner console before you can use the connection.</p>',
    successDescription: 'Success',
  })
  .input(CreateConnectionRequestSchema)
  .output(CreateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
