import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  BuildBatchFilterSchema,
  ListBuildBatchesOutputSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListBuildBatchesRouter = t.router({
  postXAmzTargetCodeBuild20161006ListBuildBatches: t.procedure
    .input(
      v.partial(
        v.object({
          maxResults: v.string(),
          nextToken: v.string(),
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
    .output(ListBuildBatchesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
