import { os } from '@orpc/server'
import { DescribeInterconnectsRequestSchema, InterconnectsSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeInterconnects = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeInterconnects',
    description:
      'Lists the interconnects owned by the Amazon Web Services account or only the specified interconnect.',
    successDescription: 'Success',
  })
  .input(DescribeInterconnectsRequestSchema)
  .output(InterconnectsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
