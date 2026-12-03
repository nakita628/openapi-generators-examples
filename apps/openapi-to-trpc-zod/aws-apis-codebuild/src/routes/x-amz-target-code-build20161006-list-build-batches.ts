import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  BuildBatchFilterSchema,
  ListBuildBatchesOutputSchema,
  SortOrderTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeBuild20161006ListBuildBatchesRouter = t.router({
  postXAmzTargetCodeBuild20161006ListBuildBatches: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
