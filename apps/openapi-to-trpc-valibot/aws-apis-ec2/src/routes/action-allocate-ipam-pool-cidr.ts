import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringSchema } from '../components'

const t = initTRPC.create()

export const ActionAllocateIpamPoolCidrRouter = t.router({
  getActionAllocateIpamPoolCidr: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamPoolId: v.string(),
        Cidr: v.optional(v.string()),
        NetmaskLength: v.optional(v.pipe(v.number(), v.integer())),
        ClientToken: v.optional(v.string()),
        Description: v.optional(v.string()),
        PreviewNextCidr: v.optional(v.boolean()),
        DisallowedCidr: v.optional(v.array(v.intersect([StringSchema, v.any()]))),
        Action: v.literal('AllocateIpamPoolCidr'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionAllocateIpamPoolCidr: t.procedure
    .input(
      v.object({ Action: v.literal('AllocateIpamPoolCidr'), Version: v.literal('2016-11-15') }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
