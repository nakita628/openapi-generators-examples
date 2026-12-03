import { os } from '@orpc/server'
import { UpdateResourceRequestSchema, UpdateResourceResponseSchema } from '../components'

export const postXAmzTargetWorkMailServiceUpdateResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.UpdateResource',
    description:
      'Updates data for the resource. To have the latest information, it must be preceded by a <a>DescribeResource</a> call. The dataset in the request should be the one expected when performing another <code>DescribeResource</code> call.',
    successDescription: 'Success',
  })
  .input(UpdateResourceRequestSchema)
  .output(UpdateResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
