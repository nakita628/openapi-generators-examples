import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateEndpointAccessRouter = t.router({
  getActionCreateEndpointAccess: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        ResourceOwner: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        EndpointName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SubnetGroupName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('CreateEndpointAccess'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateEndpointAccess: t.procedure
    .input(
      v.object({ Action: v.literal('CreateEndpointAccess'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
