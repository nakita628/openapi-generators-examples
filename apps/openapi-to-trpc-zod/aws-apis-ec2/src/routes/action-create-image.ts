import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BlockDeviceMappingSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateImageRouter = t.router({
  getActionCreateImage: t.procedure
    .input(
      z.object({
        BlockDeviceMapping: z
          .array(z.intersection(BlockDeviceMappingSchema, z.any()))
          .exactOptional(),
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        InstanceId: z.string(),
        Name: z.string(),
        NoReboot: z.boolean().exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        Action: z.literal('CreateImage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateImage: t.procedure
    .input(z.object({ Action: z.literal('CreateImage'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
