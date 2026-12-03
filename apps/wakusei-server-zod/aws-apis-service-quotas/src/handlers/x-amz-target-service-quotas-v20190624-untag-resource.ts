import { os } from '@orpc/server'
import { UntagResourceRequestSchema, UntagResourceResponseSchema } from '../components'

export const postXAmzTargetServiceQuotasV20190624UntagResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=ServiceQuotasV20190624.UntagResource',
    description:
      'Removes tags from the specified applied quota. You can specify one or more tags to remove.',
    successDescription: 'Success',
  })
  .input(UntagResourceRequestSchema)
  .output(UntagResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
