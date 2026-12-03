import { os } from '@orpc/server'
import {
  RemoveTagsFromResourceMessageSchema,
  RemoveTagsFromResourceResponseSchema,
} from '../components'

export const postXAmzTargetAmazonDMSv20160101RemoveTagsFromResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.RemoveTagsFromResource',
    description:
      'Removes metadata tags from an DMS resource, including replication instance, endpoint, subnet group, and migration task. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
    successDescription: 'Success',
  })
  .input(RemoveTagsFromResourceMessageSchema)
  .output(RemoveTagsFromResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
