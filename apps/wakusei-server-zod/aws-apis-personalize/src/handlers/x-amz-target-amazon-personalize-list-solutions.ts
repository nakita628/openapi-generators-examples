import { os } from '@orpc/server'
import * as z from 'zod'
import { ArnSchema, ListSolutionsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListSolutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListSolutions',
    description:
      'Returns a list of solutions that use the given dataset group. When a dataset group is not specified, all the solutions associated with the account are listed. The response provides the properties for each solution, including the Amazon Resource Name (ARN). For more information on solutions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      datasetGroupArn: z
        .intersection(
          ArnSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the dataset group.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListSolutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
