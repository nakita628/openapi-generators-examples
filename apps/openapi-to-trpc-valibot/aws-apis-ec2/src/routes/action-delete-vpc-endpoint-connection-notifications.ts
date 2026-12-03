import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ConnectionNotificationIdSchema } from '../components'

const t = initTRPC.create()

export const ActionDeleteVpcEndpointConnectionNotificationsRouter = t.router({
  getActionDeleteVpcEndpointConnectionNotifications: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ConnectionNotificationId: v.array(v.intersect([ConnectionNotificationIdSchema, v.any()])),
        Action: v.literal('DeleteVpcEndpointConnectionNotifications'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteVpcEndpointConnectionNotifications: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteVpcEndpointConnectionNotifications'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
