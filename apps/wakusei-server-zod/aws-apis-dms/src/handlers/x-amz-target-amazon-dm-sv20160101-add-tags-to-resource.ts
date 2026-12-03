import { os } from '@orpc/server'
import { AddTagsToResourceMessageSchema, AddTagsToResourceResponseSchema } from '../components'

export const postXAmzTargetAmazonDMSv20160101AddTagsToResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonDMSv20160101.AddTagsToResource',
    description:
      'Adds metadata tags to an DMS resource, including replication instance, endpoint, subnet group, and migration task. These tags can also be used with cost allocation reporting to track cost associated with DMS resources, or used in a Condition statement in an IAM policy for DMS. For more information, see <a href="https://docs.aws.amazon.com/dms/latest/APIReference/API_Tag.html"> <code>Tag</code> </a> data type description.',
    successDescription: 'Success',
  })
  .input(AddTagsToResourceMessageSchema)
  .output(AddTagsToResourceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
