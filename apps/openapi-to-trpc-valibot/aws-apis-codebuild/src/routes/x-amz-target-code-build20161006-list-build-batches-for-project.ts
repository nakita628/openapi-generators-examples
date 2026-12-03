import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BuildBatchFilterSchema,
  ListBuildBatchesForProjectOutputSchema,
  NonEmptyStringSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListBuildBatchesForProjectRouter = t.router({
  postXAmzTargetCodeBuild20161006ListBuildBatchesForProject: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
          projectName: v.intersect([
            NonEmptyStringSchema,
            v.pipe(v.any(), v.description('The name of the project.')),
          ]),
          filter: v.intersect([
            BuildBatchFilterSchema,
            v.pipe(
              v.any(),
              v.description(
                'A <code>BuildBatchFilter</code> object that specifies the filters for the search.',
              ),
            ),
          ]),
          sortOrder: v.intersect([
            SortOrderTypeSchema,
            v.pipe(
              v.any(),
              v.description(
                '<p>Specifies the sort order of the returned items. Valid values include:</p> <ul> <li> <p> <code>ASCENDING</code>: List the batch build identifiers in ascending order by identifier.</p> </li> <li> <p> <code>DESCENDING</code>: List the batch build identifiers in descending order by identifier.</p> </li> </ul>',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListBuildBatchesForProjectOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
