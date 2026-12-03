import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      maxResults: v.optional(v.string()),
      nextToken: v.optional(v.string()),
      projectName: v.optional(
        v.intersect([
          NonEmptyStringSchema,
          v.pipe(v.any(), v.description('The name of the project.')),
        ]),
      ),
      filter: v.optional(
        v.intersect([
          BuildBatchFilterSchema,
          v.pipe(
            v.any(),
            v.description(
              'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
            ),
          ),
        ]),
      ),
      sortOrder: v.optional(
        v.intersect([
          SortOrderTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListBuildBatchesForProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
