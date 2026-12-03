import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      datasetGroupArn: z
        .intersection(
          ArnSchema,
          z
            .any()
            .meta({
              description:
                'The Amazon Resource Name (ARN) of the Domain dataset group to list the recommenders for. When a Domain dataset group is not specified, all the recommenders associated with the account are listed.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListRecommendersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
