import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListResourceEvaluationsResponseSchema,
  ResourceEvaluationFiltersSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetStarlingDoveServiceListResourceEvaluationsRouter = t.router({
  postXAmzTargetStarlingDoveServiceListResourceEvaluations: t.procedure
    .input(
      z.object({
        Limit: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Filters: z
          .intersection(
            ResourceEvaluationFiltersSchema,
            z
              .any()
              .meta({ description: 'Returns a <code>ResourceEvaluationFilters</code> object.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListResourceEvaluationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
