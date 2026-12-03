import { os } from '@orpc/server'
import * as z from 'zod'
import { ListBuildsOutputSchema, SortOrderTypeSchema } from '../components'

export const postXAmzTargetCodeBuild20161006ListBuilds = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListBuilds',
    description: 'Gets a list of build IDs, with each build ID representing a single build.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      nextToken: z.string().exactOptional(),
      sortOrder: z
        .intersection(
          SortOrderTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>The order to list build IDs. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build IDs in ascending order by build ID.</p> </li> <li> <p> <code>DESCENDING</code>: List the build IDs in descending order by build ID.</p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListBuildsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
