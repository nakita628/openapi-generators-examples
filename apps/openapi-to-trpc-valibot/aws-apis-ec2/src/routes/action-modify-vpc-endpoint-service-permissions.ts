import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServicePermissionsRouter = t.router({
  getActionModifyVpcEndpointServicePermissions: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ServiceId: v.string(),
        AddAllowedPrincipals: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        RemoveAllowedPrincipals: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('ModifyVpcEndpointServicePermissions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServicePermissions: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVpcEndpointServicePermissions'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
