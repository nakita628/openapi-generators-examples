import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BlockDeviceMappingSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterImageRouter = t.router({
  getActionRegisterImage: t.procedure
    .input(
      v.object({
        ImageLocation: v.optional(v.string()),
        Architecture: v.optional(
          v.picklist(['i386', 'x86_64', 'arm64', 'x86_64_mac', 'arm64_mac']),
        ),
        BlockDeviceMapping: v.optional(v.array(v.intersect([BlockDeviceMappingSchema, v.any()]))),
        Description: v.optional(v.string()),
        DryRun: v.optional(v.boolean()),
        EnaSupport: v.optional(v.boolean()),
        KernelId: v.optional(v.string()),
        Name: v.string(),
        BillingProduct: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        RamdiskId: v.optional(v.string()),
        RootDeviceName: v.optional(v.string()),
        SriovNetSupport: v.optional(v.string()),
        VirtualizationType: v.optional(v.string()),
        BootMode: v.optional(v.picklist(['legacy-bios', 'uefi', 'uefi-preferred'])),
        TpmSupport: v.optional(v.literal('v2.0')),
        UefiData: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(64000))),
        ImdsSupport: v.optional(v.literal('v2.0')),
        Action: v.literal('RegisterImage'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterImage: t.procedure
    .input(v.object({ Action: v.literal('RegisterImage'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
