import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'datasetGroupArn?': type(ArnSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the dataset group.'),
      ),
    }),
  )
  .output(ListSolutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
