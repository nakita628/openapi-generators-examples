import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListNamedQueriesOutputSchema, WorkGroupNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonAthenaListNamedQueriesRouter = t.router({
  postXAmzTargetAmazonAthenaListNamedQueries: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          WorkGroup: v.intersect([
            WorkGroupNameSchema,
            v.pipe(
              v.any(),
              v.description(
                'The name of the workgroup from which the named queries are being returned. If a workgroup is not specified, the saved queries for the primary workgroup are returned.',
              ),
            ),
          ]),
        }),
      ),
    )
    .output(ListNamedQueriesOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
