import { os } from '@orpc/server'
import { DeleteLogPatternRequestSchema, DeleteLogPatternResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDeleteLogPattern = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DeleteLogPattern',
    description: 'Removes the specified log pattern from a <code>LogPatternSet</code>.',
    successDescription: 'Success',
  })
  .input(DeleteLogPatternRequestSchema)
  .output(DeleteLogPatternResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
