import { os } from '@orpc/server'
import { UpdateComponentRequestSchema, UpdateComponentResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceUpdateComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.UpdateComponent',
    description:
      'Updates the custom component name and/or the list of resources that make up the component.',
    successDescription: 'Success',
  })
  .input(UpdateComponentRequestSchema)
  .output(UpdateComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
