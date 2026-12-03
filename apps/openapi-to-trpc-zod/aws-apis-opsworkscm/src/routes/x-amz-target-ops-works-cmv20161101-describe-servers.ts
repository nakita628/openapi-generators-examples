import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DescribeServersResponseSchema, ServerNameSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetOpsWorksCMV20161101DescribeServersRouter = t.router({
  postXAmzTargetOpsWorksCMV20161101DescribeServers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        ServerName: z
          .intersection(
            ServerNameSchema,
            z.any().meta({ description: 'Describes the server with the specified ServerName.' }),
          )
          .exactOptional(),
      }),
    )
    .output(DescribeServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
