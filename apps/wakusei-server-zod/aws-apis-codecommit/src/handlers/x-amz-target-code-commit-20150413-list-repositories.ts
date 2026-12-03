import { os } from '@orpc/server'
import * as z from 'zod'
import { ListRepositoriesOutputSchema, OrderEnumSchema, SortByEnumSchema } from '../components'

export const postXAmzTargetCodeCommit20150413ListRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListRepositories',
    description: 'Gets information about one or more repositories.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      sortBy: z
        .intersection(
          SortByEnumSchema,
          z
            .any()
            .meta({
              description:
                'The criteria used to sort the results of a list repositories operation.',
            }),
        )
        .exactOptional(),
      order: z
        .intersection(
          OrderEnumSchema,
          z
            .any()
            .meta({
              description:
                'The order in which to sort the results of a list repositories operation.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
