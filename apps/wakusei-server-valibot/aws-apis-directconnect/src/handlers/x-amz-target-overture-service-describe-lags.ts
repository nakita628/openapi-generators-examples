import { os } from '@orpc/server'
import { DescribeLagsRequestSchema, LagsSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeLags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeLags',
    description: 'Describes all your link aggregation groups (LAG) or the specified LAG.',
    successDescription: 'Success',
  })
  .input(DescribeLagsRequestSchema)
  .output(LagsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
