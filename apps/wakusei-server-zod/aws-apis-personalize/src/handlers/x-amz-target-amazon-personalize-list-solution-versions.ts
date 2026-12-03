import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      solutionArn: z
        .intersection(
          ArnSchema,
          z.any().meta({ description: 'The Amazon Resource Name (ARN) of the solution.' }),
        )
        .exactOptional(),
    }),
  )
  .output(ListSolutionVersionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
