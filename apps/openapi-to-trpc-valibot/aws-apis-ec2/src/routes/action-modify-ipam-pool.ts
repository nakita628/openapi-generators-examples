import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RequestIpamResourceTagSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyIpamPoolRouter = t.router({
  getActionModifyIpamPool: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamPoolId: v.string(),
        Description: v.optional(v.string()),
        AutoImport: v.optional(v.boolean()),
        AllocationMinNetmaskLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(128)),
        ),
        AllocationMaxNetmaskLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(128)),
        ),
        AllocationDefaultNetmaskLength: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(128)),
        ),
        ClearAllocationDefaultNetmaskLength: v.optional(v.boolean()),
        AddAllocationResourceTag: v.optional(
          v.array(v.intersect([RequestIpamResourceTagSchema, v.any()])),
        ),
        RemoveAllocationResourceTag: v.optional(
          v.array(v.intersect([RequestIpamResourceTagSchema, v.any()])),
        ),
        Action: v.literal('ModifyIpamPool'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamPool: t.procedure
    .input(v.object({ Action: v.literal('ModifyIpamPool'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
