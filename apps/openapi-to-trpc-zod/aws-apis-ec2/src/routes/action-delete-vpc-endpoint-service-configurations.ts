import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VpcEndpointServiceIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteVpcEndpointServiceConfigurationsRouter = t.router({
  getActionDeleteVpcEndpointServiceConfigurations: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ServiceId: z.array(z.intersection(VpcEndpointServiceIdSchema, z.any())),
        Action: z.literal('DeleteVpcEndpointServiceConfigurations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcEndpointServiceConfigurations: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteVpcEndpointServiceConfigurations'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
