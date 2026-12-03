import { os } from '@orpc/server'
import { AddTagsRequestSchema, AddTagsResponseSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101AddTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.AddTags',
    description:
      "Adds one or more tags to a trail, event data store, or channel, up to a limit of 50. Overwrites an existing tag's value when a new value is specified for an existing tag key. Tag key names must be unique; you cannot have two keys with the same name but different values. If you specify a key without a value, the tag will be created with the specified key and a value of null. You can tag a trail or event data store that applies to all Amazon Web Services Regions only from the Region in which the trail or event data store was created (also known as its home region).",
    successDescription: 'Success',
  })
  .input(AddTagsRequestSchema)
  .output(AddTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
