import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateEndpointAccessRouter = t.router({
  getActionCreateEndpointAccess: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647).exactOptional(),
        ResourceOwner: z.string().max(2147483647).exactOptional(),
        EndpointName: z.string().max(2147483647),
        SubnetGroupName: z.string().max(2147483647),
        VpcSecurityGroupIds: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('CreateEndpointAccess'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEndpointAccess: t.procedure
    .input(
      z.object({ Action: z.literal('CreateEndpointAccess'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
