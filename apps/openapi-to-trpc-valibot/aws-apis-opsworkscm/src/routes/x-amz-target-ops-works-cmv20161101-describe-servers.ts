import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DescribeServersResponseSchema, ServerNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeServersRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeServers: t.procedure
    .input(
      v.partial(
        v.object({
          MaxResults: v.string(),
          NextToken: v.string(),
          ServerName: v.intersect([
            ServerNameSchema,
            v.pipe(v.any(), v.description('Describes the server with the specified ServerName.')),
          ]),
        }),
      ),
    )
    .output(DescribeServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
