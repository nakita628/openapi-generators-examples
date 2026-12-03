import { os } from '@orpc/server'
import { type } from 'arktype'
import { ArnSchema, ListSolutionVersionsResponseSchema } from '../components'

export const postXAmzTargetAmazonPersonalizeListSolutionVersions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonPersonalize.ListSolutionVersions',
    description:
      'Returns a list of solution versions for the given solution. When a solution is not specified, all the solution versions associated with the account are listed. The response provides the properties for each solution version, including the Amazon Resource Name (ARN).',
    successDescription: 'Success',
  })
  .input(
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'solutionArn?': type(ArnSchema).and(
        type('unknown').describe('The Amazon Resource Name (ARN) of the solution.'),
      ),
    }),
  )
  .output(ListSolutionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
