import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcEndpointConnectionNotificationRouter = t.router({
  getActionCreateVpcEndpointConnectionNotification: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ServiceId: z.string().exactOptional(),
        VpcEndpointId: z.string().exactOptional(),
        ConnectionNotificationArn: z.string(),
        ConnectionEvents: z.array(z.intersection(StringSchema, z.any())),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateVpcEndpointConnectionNotification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcEndpointConnectionNotification: t.procedure
    .input(
      z.object({
        Action: z.literal('CreateVpcEndpointConnectionNotification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
