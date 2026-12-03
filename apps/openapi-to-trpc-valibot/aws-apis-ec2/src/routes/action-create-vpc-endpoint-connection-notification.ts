import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateVpcEndpointConnectionNotificationRouter = t.router({
  getActionCreateVpcEndpointConnectionNotification: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        ServiceId: v.optional(v.string()),
        VpcEndpointId: v.optional(v.string()),
        ConnectionNotificationArn: v.string(),
        ConnectionEvents: v.array(v.intersect([StringSchema, v.any()])),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CreateVpcEndpointConnectionNotification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateVpcEndpointConnectionNotification: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateVpcEndpointConnectionNotification'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
