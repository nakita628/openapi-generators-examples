import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListTagsResponseSchema, ResourceIdSchema } from '../components'

export const postXAmzTargetBaldrApiServiceListTags = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=BaldrApiService.ListTags',
    description:
      '<p>Gets a list of tags for the specified AWS CloudHSM cluster.</p> <p>This is a paginated operation, which means that each response might contain only a subset of all the tags. When the response contains only a subset of tags, it includes a <code>NextToken</code> value. Use this value in a subsequent <code>ListTags</code> request to get more tags. When you receive a response with no <code>NextToken</code> (or an empty or null value), that means there are no more tags to get.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      ResourceId: v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The cluster identifier (ID) for the cluster whose tags you are getting. To find the cluster ID, use <a>DescribeClusters</a>.',
          ),
        ),
      ]),
    }),
  )
  .output(ListTagsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
