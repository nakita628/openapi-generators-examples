import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BlockDeviceMappingSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateImageRouter = t.router({
  getActionCreateImage: t.procedure
    .input(
      v.object({
        BlockDeviceMapping: v.optional(v.array(v.intersect([BlockDeviceMappingSchema, v.any()]))),
        Description: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        InstanceId: v.string(),
        Name: v.string(),
        NoReboot: v.optional(v.boolean()),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        Action: v.literal('CreateImage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateImage: t.procedure
    .input(v.object({ Action: v.literal('CreateImage'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
