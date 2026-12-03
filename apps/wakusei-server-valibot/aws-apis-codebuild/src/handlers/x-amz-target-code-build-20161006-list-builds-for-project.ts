import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ListBuildsForProjectOutputSchema,
  NonEmptyStringSchema,
  SortOrderTypeSchema,
} from '../components'

export const postXAmzTargetCodeBuild20161006ListBuildsForProject = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeBuild_20161006.ListBuildsForProject',
    description:
      'Gets a list of build identifiers for the specified build project, with each build identifier representing a single build.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      projectName: v.intersect([
        NonEmptyStringSchema,
        v.pipe(v.any(), v.description('The name of the CodeBuild project.')),
      ]),
      sortOrder: v.optional(
        v.intersect([
          SortOrderTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The order to sort the results in. The results are sorted by build number, not the build identifier. If this is not specified, the results are sorted in descending order.</p> <p>Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the build identifiers in ascending order, by build number.</p> </li> <li> <p> <code>DESCENDING</code>: List the build identifiers in descending order, by build number.</p> </li> </ul> <p>If the project has more than 100 builds, setting the sort order will result in an error. </p>',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListBuildsForProjectOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
