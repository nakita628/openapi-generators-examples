import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyEndpointAccessRouter = t.router({
  getActionModifyEndpointAccess: t.procedure
    .input(
      v.object({
        EndpointName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        VpcSecurityGroupIds: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('ModifyEndpointAccess'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyEndpointAccess: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyEndpointAccess'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
