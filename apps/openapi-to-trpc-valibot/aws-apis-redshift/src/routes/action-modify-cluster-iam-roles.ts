import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterIamRolesRouter = t.router({
  getActionModifyClusterIamRoles: t.procedure
    .input(
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        AddIamRoles: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        RemoveIamRoles: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        DefaultIamRoleArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        Action: v.literal('ModifyClusterIamRoles'),
        Version: v.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterIamRoles: t.procedure
    .input(
      v.object({ Action: v.literal('ModifyClusterIamRoles'), Version: v.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
