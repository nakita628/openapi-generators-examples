import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'maxResults?': type('string'),
      'nextToken?': type('string'),
      'projectName?': type(NonEmptyStringSchema).and(
        type('unknown').describe('The name of the project.'),
      ),
      'filter?': type(BuildBatchFilterSchema).and(
        type('unknown').describe(
          'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
        ),
      ),
      'sortOrder?': type(SortOrderTypeSchema).and(
        type('unknown').describe(
          '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
        ),
      ),
    }),
  )
  .output(ListBuildBatchesForProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
