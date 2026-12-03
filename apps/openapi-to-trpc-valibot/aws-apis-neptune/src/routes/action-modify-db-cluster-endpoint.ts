import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyDBClusterEndpointRouter = t.router({
  getActionModifyDBClusterEndpoint: t.procedure
    .input(
      v.object({
        DBClusterEndpointIdentifier: v.string(),
        EndpointType: v.optional(v.string()),
        StaticMembers: v.optional(v.array(StringSchema)),
        ExcludedMembers: v.optional(v.array(StringSchema)),
        Action: v.literal('ModifyDBClusterEndpoint'),
        Version: v.literal('2014-10-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBClusterEndpoint: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyDBClusterEndpoint'), Version: v.literal('2014-10-31') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
