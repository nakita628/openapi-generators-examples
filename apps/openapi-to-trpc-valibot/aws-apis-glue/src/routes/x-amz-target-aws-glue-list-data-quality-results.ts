import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  DataQualityResultFilterCriteriaSchema,
  ListDataQualityResultsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityResultsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityResults: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          Filter: v.intersect([
            DataQualityResultFilterCriteriaSchema,
            v.pipe(v.any(), v.description('The filter criteria.')),
          ]),
        }),
      ),
    )
    .output(ListDataQualityResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
