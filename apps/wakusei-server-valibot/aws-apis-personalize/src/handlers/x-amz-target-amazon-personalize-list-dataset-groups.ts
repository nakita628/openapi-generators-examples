import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListDatasetGroupsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListDatasetGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListDatasetGroups',
    description:
      'Returns a list of dataset groups. The response provides the properties for each dataset group, including the Amazon Resource Name (ARN). For more information on dataset groups, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetGroup.html">CreateDatasetGroup</a>.',
    successDescription: 'Success',
  })
  .input(v.object({ maxResults: v.optional(v.string()), nextToken: v.optional(v.string()) }))
  .output(ListDatasetGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
