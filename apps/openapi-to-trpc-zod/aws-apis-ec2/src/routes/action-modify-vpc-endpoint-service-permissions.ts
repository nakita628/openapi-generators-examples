import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointServicePermissionsRouter = t.router({
  getActionModifyVpcEndpointServicePermissions: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ServiceId: z.string(),
        AddAllowedPrincipals: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        RemoveAllowedPrincipals: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('ModifyVpcEndpointServicePermissions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointServicePermissions: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVpcEndpointServicePermissions'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
