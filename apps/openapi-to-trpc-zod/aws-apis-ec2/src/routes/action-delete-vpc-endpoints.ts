import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { VpcEndpointIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteVpcEndpointsRouter = t.router({
  getActionDeleteVpcEndpoints: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        VpcEndpointId: z.array(z.intersection(VpcEndpointIdSchema, z.any())),
        Action: z.literal('DeleteVpcEndpoints'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcEndpoints: t.procedure
    .input(z.object({ Action: z.literal('DeleteVpcEndpoints'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
