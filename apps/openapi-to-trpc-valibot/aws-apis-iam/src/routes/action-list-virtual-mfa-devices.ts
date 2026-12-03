import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListVirtualMFADevicesRouter = t.router({
  getActionListVirtualMFADevices: t.procedure
    .input(
      v.object({
        AssignmentStatus: v.optional(v.picklist(['Assigned', 'Unassigned', 'Any'])),
        Marker: v.optional(
          v.pipe(v.string(), v.regex(/[\u0020-\u00FF]+/), v.minCodePoints(1), v.maxCodePoints(320)),
        ),
        MaxItems: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000))),
        Action: v.literal('ListVirtualMFADevices'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListVirtualMFADevices: t.procedure
    .input(
      v.object({
        MaxItems: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('ListVirtualMFADevices'),
        Version: v.literal('2010-05-08'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
