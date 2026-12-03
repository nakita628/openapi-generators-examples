import { os } from '@orpc/server'
import { UpdateLogPatternRequestSchema, UpdateLogPatternResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceUpdateLogPattern = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.UpdateLogPattern',
    description: 'Adds a log pattern to a <code>LogPatternSet</code>.',
    successDescription: 'Success',
  })
  .input(UpdateLogPatternRequestSchema)
  .output(UpdateLogPatternResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
