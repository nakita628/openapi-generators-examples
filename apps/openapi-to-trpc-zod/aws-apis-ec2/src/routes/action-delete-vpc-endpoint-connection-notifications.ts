import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ConnectionNotificationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteVpcEndpointConnectionNotificationsRouter = t.router({
  getActionDeleteVpcEndpointConnectionNotifications: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ConnectionNotificationId: z.array(z.intersection(ConnectionNotificationIdSchema, z.any())),
        Action: z.literal('DeleteVpcEndpointConnectionNotifications'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcEndpointConnectionNotifications: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteVpcEndpointConnectionNotifications'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
