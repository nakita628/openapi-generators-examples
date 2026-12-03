import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DataQualityResultFilterCriteriaSchema,
  ListDataQualityResultsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListDataQualityResultsRouter = t.router({
  postXAmzTargetAWSGlueListDataQualityResults: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filter: z
          .intersection(
            DataQualityResultFilterCriteriaSchema,
            z.any().meta({ description: 'The filter criteria.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListDataQualityResultsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
