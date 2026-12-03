import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListTagsResponseSchema, ResourceIdListSchema } from '../components'

export const postXAmzTargetComAmazonawsCloudtrailV20131101CloudTrail20131101ListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=com.amazonaws.cloudtrail.v20131101.CloudTrail_20131101.ListTags',
    description:
      'Lists the tags for the trail, event data store, or channel in the current region.',
    successDescription: 'Success',
  })
  .input(
    type({
      'NextToken?': type('string'),
      ResourceIdList: type(ResourceIdListSchema).and(
        type('unknown').describe(
          'Specifies a list of trail, event data store, or channel ARNs whose tags will be listed. The list has a limit of 20 ARNs.',
        ),
      ),
    }),
  )
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
