import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CostAllocationTagKeyListSchema,
  CostAllocationTagStatusSchema,
  CostAllocationTagTypeSchema,
  ListCostAllocationTagsResponseSchema,
} from '../components'

export const postXAmzTargetAWSInsightsIndexServiceListCostAllocationTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSInsightsIndexService.ListCostAllocationTags',
    description:
      'Get a list of cost allocation tags. All inputs in the API are optional and serve as filters. By default, all cost allocation tags are returned. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      Status: v.optional(
        v.intersect([
          CostAllocationTagStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              'The status of cost allocation tag keys that are returned for this request. ',
            ),
          ),
        ]),
      ),
      TagKeys: v.optional(
        v.intersect([
          CostAllocationTagKeyListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of cost allocation tag keys that are returned for this request. ',
            ),
          ),
        ]),
      ),
      Type: v.optional(
        v.intersect([
          CostAllocationTagTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of <code>CostAllocationTag</code> object that are returned for this request. The <code>AWSGenerated</code> type tags are tags that Amazon Web Services defines and applies to support Amazon Web Services resources for cost allocation purposes. The <code>UserDefined</code> type tags are tags that you define, create, and apply to resources. ',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListCostAllocationTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
