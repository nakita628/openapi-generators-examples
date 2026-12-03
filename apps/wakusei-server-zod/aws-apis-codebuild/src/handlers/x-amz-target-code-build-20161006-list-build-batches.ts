import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BuildBatchFilterSchema,
  ListBuildBatchesOutputSchema,
  SortOrderTypeSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006ListBuildBatches = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatches',
    description: 'Retrieves the identifiers of your build batches in the current region.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      filter: z
        .intersection(
          BuildBatchFilterSchema,
          z
            .any()
            .meta({
              description:
                'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
            }),
        )
        .exactOptional(),
      sortOrder: z
        .intersection(
          SortOrderTypeSchema,
          z
            .any()
            .meta({
              description:
                '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListBuildBatchesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
