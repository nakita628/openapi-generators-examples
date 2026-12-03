import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BuildBatchFilterSchema,
  ListBuildBatchesForProjectOutputSchema,
  NonEmptyStringSchema,
  SortOrderTypeSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006ListBuildBatchesForProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListBuildBatchesForProject',
    description: 'Retrieves the identifiers of the build batches for a specific project.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
      projectName: z
        .intersection(
          NonEmptyStringSchema,
          z.any().meta({ description: 'The name of the project.' }),
        )
        .exactOptional(),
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
  .output(ListBuildBatchesForProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
