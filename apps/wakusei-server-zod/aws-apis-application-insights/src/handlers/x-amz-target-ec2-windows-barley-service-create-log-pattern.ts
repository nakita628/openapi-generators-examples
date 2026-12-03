import { os } from '@orpc/server'
import { CreateLogPatternRequestSchema, CreateLogPatternResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceCreateLogPattern = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.CreateLogPattern',
    description: 'Adds an log pattern to a <code>LogPatternSet</code>.',
    successDescription: 'Success',
  })
  .input(CreateLogPatternRequestSchema)
  .output(CreateLogPatternResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
