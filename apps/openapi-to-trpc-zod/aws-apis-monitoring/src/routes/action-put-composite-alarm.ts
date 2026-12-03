import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResourceNameSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPutCompositeAlarmRouter = t.router({
  getActionPutCompositeAlarm: t.procedure
    .input(
      z.object({
        ActionsEnabled: z.boolean().exactOptional(),
        AlarmActions: z.array(ResourceNameSchema).max(5).exactOptional(),
        AlarmDescription: z.string().min(0).max(1024).exactOptional(),
        AlarmName: z.string().min(1).max(255),
        AlarmRule: z.string().min(1).max(10240),
        InsufficientDataActions: z.array(ResourceNameSchema).max(5).exactOptional(),
        OKActions: z.array(ResourceNameSchema).max(5).exactOptional(),
        Tags: z.array(TagSchema).exactOptional(),
        ActionsSuppressor: z.string().min(1).max(1600).exactOptional(),
        ActionsSuppressorWaitPeriod: z.int().exactOptional(),
        ActionsSuppressorExtensionPeriod: z.int().exactOptional(),
        Action: z.literal('PutCompositeAlarm'),
        Version: z.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutCompositeAlarm: t.procedure
    .input(z.object({ Action: z.literal('PutCompositeAlarm'), Version: z.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
