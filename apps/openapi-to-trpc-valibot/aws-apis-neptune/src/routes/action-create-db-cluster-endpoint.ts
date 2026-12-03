import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateDBClusterEndpointRouter = t.router({
  getActionCreateDBClusterEndpoint: t.procedure
    .input(
      v.object({
        DBClusterIdentifier: v.string(),
        DBClusterEndpointIdentifier: v.string(),
        EndpointType: v.string(),
        StaticMembers: v.optional(v.array(StringSchema)),
        ExcludedMembers: v.optional(v.array(StringSchema)),
        Tags: v.optional(v.array(v.intersect([TagSchema, v.any()]))),
        Action: v.literal('CreateDBClusterEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateDBClusterEndpoint: t.procedure
    .input(
      v.object({ Action: v.literal('CreateDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
