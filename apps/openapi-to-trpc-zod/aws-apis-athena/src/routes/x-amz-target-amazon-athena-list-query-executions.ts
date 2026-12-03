import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListQueryExecutionsOutputSchema, WorkGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListQueryExecutionsRouter = t.router({
  postXAmzTargetAmazonAthenaListQueryExecutions: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        WorkGroup: z
          .intersection(
            WorkGroupNameSchema,
            z
              .any()
              .meta({
                description:
                  'The name of the workgroup from which queries are being returned. If a workgroup is not specified, a list of available query execution IDs for the queries in the primary workgroup is returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListQueryExecutionsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
