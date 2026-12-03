import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyClusterIamRolesRouter = t.router({
  getActionModifyClusterIamRoles: t.procedure
    .input(
      z.object({
        ClusterIdentifier: z.string().max(2147483647),
        AddIamRoles: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        RemoveIamRoles: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        DefaultIamRoleArn: z.string().max(2147483647).exactOptional(),
        Action: z.literal('ModifyClusterIamRoles'),
        Version: z.literal('2012-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyClusterIamRoles: t.procedure
    .input(
      z.object({ Action: z.literal('ModifyClusterIamRoles'), Version: z.literal('2012-12-01') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
