import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListWorkforcesResponseSchema,
  ListWorkforcesSortByOptionsSchema,
  SortOrderSchema,
  WorkforceNameSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListWorkforcesRouter = t.router({
  postXAmzTargetSageMakerListWorkforces: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          SortBy: v.intersect([
            ListWorkforcesSortByOptionsSchema,
            v.pipe(
              v.any(),
              v.description('Sort workforces using the workforce name or creation date.'),
            ),
          ]),
          SortOrder: v.intersect([
            SortOrderSchema,
            v.pipe(v.any(), v.description('Sort workforces in ascending or descending order.')),
          ]),
          NameContains: v.intersect([
            WorkforceNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'A filter you can use to search for workforces using part of the workforce name.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListWorkforcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
