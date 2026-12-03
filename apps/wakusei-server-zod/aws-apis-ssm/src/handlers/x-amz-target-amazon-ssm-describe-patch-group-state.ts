import { os } from '@orpc/server'
import {
  DescribePatchGroupStateRequestSchema,
  DescribePatchGroupStateResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMDescribePatchGroupState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.DescribePatchGroupState',
    description:
      'Returns high-level aggregated patch compliance state information for a patch group.',
    successDescription: 'Success',
  })
  .input(DescribePatchGroupStateRequestSchema)
  .output(DescribePatchGroupStateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
