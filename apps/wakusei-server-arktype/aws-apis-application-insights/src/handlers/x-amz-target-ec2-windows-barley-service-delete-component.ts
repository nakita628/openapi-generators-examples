import { os } from '@orpc/server'
import { DeleteComponentRequestSchema, DeleteComponentResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDeleteComponent = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DeleteComponent',
    description:
      'Ungroups a custom component. When you ungroup custom components, all applicable monitors that are set up for the component are removed and the instances revert to their standalone status.',
    successDescription: 'Success',
  })
  .input(DeleteComponentRequestSchema)
  .output(DeleteComponentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
