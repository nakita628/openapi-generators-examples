import { os } from '@orpc/server'
import { ListTagsForResourceMessageSchema, ListTagsForResourceResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101ListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.ListTagsForResource',
    description:
      'Lists all metadata tags attached to an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
    successDescription: 'Success',
  })
  .input(ListTagsForResourceMessageSchema)
  .output(ListTagsForResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
