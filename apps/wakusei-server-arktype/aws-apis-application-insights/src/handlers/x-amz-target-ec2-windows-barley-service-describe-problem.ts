import { os } from '@orpc/server'
import { DescribeProblemRequestSchema, DescribeProblemResponseSchema } from '../components'

export const postXAmzTargetEC2WindowsBarleyServiceDescribeProblem = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblem',
    description: 'Describes an application problem.',
    successDescription: 'Success',
  })
  .input(DescribeProblemRequestSchema)
  .output(DescribeProblemResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
