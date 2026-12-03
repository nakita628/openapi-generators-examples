import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDescribeEndpointAuthorizationRouter = t.router({
  getActionDescribeEndpointAuthorization: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        Account: z.string().max(2147483647).exactOptional(),
        Grantee: z.boolean().exactOptional(),
        MaxRecords: z.int().exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeEndpointAuthorization'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeEndpointAuthorization: t.procedure
    .input(
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeEndpointAuthorization'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
