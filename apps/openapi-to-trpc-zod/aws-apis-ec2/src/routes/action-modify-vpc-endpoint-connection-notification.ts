import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyVpcEndpointConnectionNotificationRouter = t.router({
  getActionModifyVpcEndpointConnectionNotification: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        ConnectionNotificationId: z.string(),
        ConnectionNotificationArn: z.string().exactOptional(),
        ConnectionEvents: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        Action: z.literal('ModifyVpcEndpointConnectionNotification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyVpcEndpointConnectionNotification: t.procedure
    .input(
      z.object({
        Action: z.literal('ModifyVpcEndpointConnectionNotification'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
