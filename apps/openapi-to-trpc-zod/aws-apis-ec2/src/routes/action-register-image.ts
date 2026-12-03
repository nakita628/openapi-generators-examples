import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BlockDeviceMappingSchema, StringSchema } from '../components'

const t = initTRPC.create()

export const ActionRegisterImageRouter = t.router({
  getActionRegisterImage: t.procedure
    .input(
      z.object({
        ImageLocation: z.string().exactOptional(),
        Architecture: z
          .enum(['i386', 'x86_64', 'arm64', 'x86_64_mac', 'arm64_mac'])
          .exactOptional(),
        BlockDeviceMapping: z
          .array(z.intersection(BlockDeviceMappingSchema, z.any()))
          .exactOptional(),
        Description: z.string().exactOptional(),
        DryRun: z.boolean().exactOptional(),
        EnaSupport: z.boolean().exactOptional(),
        KernelId: z.string().exactOptional(),
        Name: z.string(),
        BillingProduct: z.array(z.intersection(StringSchema, z.any())).exactOptional(),
        RamdiskId: z.string().exactOptional(),
        RootDeviceName: z.string().exactOptional(),
        SriovNetSupport: z.string().exactOptional(),
        VirtualizationType: z.string().exactOptional(),
        BootMode: z.enum(['legacy-bios', 'uefi', 'uefi-preferred']).exactOptional(),
        TpmSupport: z.literal('v2.0').exactOptional(),
        UefiData: z.string().min(0).max(64000).exactOptional(),
        ImdsSupport: z.literal('v2.0').exactOptional(),
        Action: z.literal('RegisterImage'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRegisterImage: t.procedure
    .input(z.object({ Action: z.literal('RegisterImage'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
