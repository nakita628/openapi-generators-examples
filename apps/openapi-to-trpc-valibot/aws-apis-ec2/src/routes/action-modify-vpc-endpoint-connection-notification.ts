import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointConnectionNotificationRouter = t.router({
  getActionModifyVpcEndpointConnectionNotification: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ConnectionNotificationId: v.string(),
        ConnectionNotificationArn: v.optional(v.string()),
        ConnectionEvents: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('ModifyVpcEndpointConnectionNotification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointConnectionNotification: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyVpcEndpointConnectionNotification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
