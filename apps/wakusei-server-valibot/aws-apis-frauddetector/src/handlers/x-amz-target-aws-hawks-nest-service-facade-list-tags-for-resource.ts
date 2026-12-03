import { os } from '@orpc/server'
import * as v from 'valibot'
import { FraudDetectorArnSchema, ListTagsForResourceResultSchema } from '../components'

export const postXAmzTargetAWSHawksNestServiceFacadeListTagsForResource = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSHawksNestServiceFacade.ListTagsForResource',
    description:
      'Lists all tags associated with the resource. This is a paginated API. To get the next page results, provide the pagination token from the response as part of your request. A null pagination token fetches the records from the beginning. ',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      resourceARN: v.intersect([
        FraudDetectorArnSchema,
        v.pipe(
          v.any(),
          v.description('The ARN that specifies the resource whose tags you want to list.'),
        ),
      ]),
    }),
  )
  .output(ListTagsForResourceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
