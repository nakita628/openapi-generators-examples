import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ResourceNameSchema, TagSchema } from '../components'

const t = initTRPC.create()

export const ActionPutCompositeAlarmRouter = t.router({
  getActionPutCompositeAlarm: t.procedure
    .input(
      v.object({
        ActionsEnabled: v.optional(v.boolean()),
        AlarmActions: v.optional(v.pipe(v.array(ResourceNameSchema), v.maxLength(5))),
        AlarmDescription: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(1024))),
        AlarmName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
        AlarmRule: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(10240)),
        InsufficientDataActions: v.optional(v.pipe(v.array(ResourceNameSchema), v.maxLength(5))),
        OKActions: v.optional(v.pipe(v.array(ResourceNameSchema), v.maxLength(5))),
        Tags: v.optional(v.array(TagSchema)),
        ActionsSuppressor: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1600)),
        ),
        ActionsSuppressorWaitPeriod: v.optional(v.pipe(v.number(), v.integer())),
        ActionsSuppressorExtensionPeriod: v.optional(v.pipe(v.number(), v.integer())),
        Action: v.literal('PutCompositeAlarm'),
        Version: v.literal('2010-08-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionPutCompositeAlarm: t.procedure
    .input(v.object({ Action: v.literal('PutCompositeAlarm'), Version: v.literal('2010-08-01') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
