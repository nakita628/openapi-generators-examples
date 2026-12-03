import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListRepositoriesOutputSchema, OrderEnumSchema, SortByEnumSchema } from '../components'

export const postXAmzTargetCodeCommit20150413ListRepositories = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListRepositories',
    description: 'Gets information about one or more repositories.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      sortBy: v.optional(
        v.intersect([
          SortByEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The criteria used to sort the results of a list repositories operation.',
            ),
          ),
        ]),
      ),
      order: v.optional(
        v.intersect([
          OrderEnumSchema,
          v.pipe(
            v.any(),
            v.description(
              'The order in which to sort the results of a list repositories operation.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListRepositoriesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
