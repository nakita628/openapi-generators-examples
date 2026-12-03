import { os } from '@orpc/server'
import { CreateFilterRequestSchema, CreateFilterResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeCreateFilter = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.CreateFilter',
    description:
      'Creates a recommendation filter. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/filter.html">Filtering recommendations and user segments</a>.',
    successDescription: 'Success',
  })
  .input(CreateFilterRequestSchema)
  .output(CreateFilterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
