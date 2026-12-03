import { os } from '@orpc/server'
import { CreateComponentRequestSchema, CreateComponentResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceCreateComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.CreateComponent',
    description: 'Creates a custom component by grouping similar standalone instances to monitor.',
    successDescription: 'Success',
  })
  .input(CreateComponentRequestSchema)
  .output(CreateComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
