import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RequestIpamResourceTagSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyIpamPoolRouter = t.router({
  getActionModifyIpamPool: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamPoolId: z.string(),
        Description: z.string().exactOptional(),
        AutoImport: z.boolean().exactOptional(),
        AllocationMinNetmaskLength: z.int().min(0).max(128).exactOptional(),
        AllocationMaxNetmaskLength: z.int().min(0).max(128).exactOptional(),
        AllocationDefaultNetmaskLength: z.int().min(0).max(128).exactOptional(),
        ClearAllocationDefaultNetmaskLength: z.boolean().exactOptional(),
        AddAllocationResourceTag: z
          .array(z.intersection(RequestIpamResourceTagSchema, z.any()))
          .exactOptional(),
        RemoveAllocationResourceTag: z
          .array(z.intersection(RequestIpamResourceTagSchema, z.any()))
          .exactOptional(),
        Action: z.literal('ModifyIpamPool'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamPool: t.procedure
    .input(z.object({ Action: z.literal('ModifyIpamPool'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
