import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListNamedQueriesOutputSchema, WorkGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListNamedQueriesRouter = t.router({
  postXAmzTargetAmazonAthenaListNamedQueries: t.procedure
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
                  'The name of the workgroup from which the named queries are being returned. If a workgroup is not specified, the saved queries for the primary workgroup are returned.',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(ListNamedQueriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
