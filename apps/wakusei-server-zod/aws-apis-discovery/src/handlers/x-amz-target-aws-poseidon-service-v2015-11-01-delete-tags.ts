import { os } from '@orpc/server'
import { DeleteTagsRequestSchema, DeleteTagsResponseSchema } from '../components'

export const postXAmzTargetAWSPoseidonServiceV20151101DeleteTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.DeleteTags',
    description:
      'Deletes the association between configuration items and one or more tags. This API accepts a list of multiple configuration items.',
    successDescription: 'Success',
  })
  .input(DeleteTagsRequestSchema)
  .output(DeleteTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
