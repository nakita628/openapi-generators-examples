import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { VpcEndpointServiceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteVpcEndpointServiceConfigurationsRouter = t.router({
  getActionDeleteVpcEndpointServiceConfigurations: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ServiceId: v.array(v.intersect([VpcEndpointServiceIdSchema, v.any()])),
        Action: v.literal('DeleteVpcEndpointServiceConfigurations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcEndpointServiceConfigurations: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteVpcEndpointServiceConfigurations'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
