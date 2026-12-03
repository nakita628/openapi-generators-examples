import { os } from '@orpc/server'
import * as v from 'valibot'
import { ArnSchema, ListRecommendersResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListRecommenders = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListRecommenders',
    description:
      'Returns a list of recommenders in a given Domain dataset group. When a Domain dataset group is not specified, all the recommenders associated with the account are listed. The response provides the properties for each recommender, including the Amazon Resource Name (ARN). For more information on recommenders, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateRecommender.html">CreateRecommender</a>.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      datasetGroupArn: v.optional(
        v.intersect([
          ArnSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the Domain dataset group to list the recommenders for. When a Domain dataset group is not specified, all the recommenders associated with the account are listed.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListRecommendersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
