import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ClientRequestTokenSchema, QueryResponseSchema, QueryStringSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101QueryRouter = t.router({
  postXAmzTargetTimestream20181101Query: t.procedure
    .input(
      z.object({
        MaxRows: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        QueryString: z.intersection(
          QueryStringSchema,
          z.any().meta({ description: ' The query to be run by Timestream. ' }),
        ),
        ClientToken: z
          .intersection(
            ClientRequestTokenSchema,
            z
              .any()
              .meta({
                description:
                  '<p> Unique, case-sensitive string of up to 64 ASCII characters specified when a <code>Query</code> request is made. Providing a <code>ClientToken</code> makes the call to <code>Query</code> <i>idempotent</i>. This means that running the same query repeatedly will produce the same result. In other words, making multiple identical <code>Query</code> requests has the same effect as making a single request. When using <code>ClientToken</code> in a query, note the following: </p> <ul> <li> <p> If the Query API is instantiated without a <code>ClientToken</code>, the Query SDK generates a <code>ClientToken</code> on your behalf.</p> </li> <li> <p>If the <code>Query</code> invocation only contains the <code>ClientToken</code> but does not include a <code>NextToken</code>, that invocation of <code>Query</code> is assumed to be a new query run.</p> </li> <li> <p>If the invocation contains <code>NextToken</code>, that particular invocation is assumed to be a subsequent invocation of a prior call to the Query API, and a result set is returned.</p> </li> <li> <p> After 4 hours, any request with the same <code>ClientToken</code> is treated as a new request. </p> </li> </ul>',
              }),
          )
          .exactOptional(),
      }),
    )
    .output(QueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
