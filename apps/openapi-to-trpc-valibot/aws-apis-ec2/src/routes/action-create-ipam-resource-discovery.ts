import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddIpamOperatingRegionSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateIpamResourceDiscoveryRouter = t.router({
  getActionCreateIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        Description: v.optional(v.string()),
        OperatingRegion: v.optional(
          v.pipe(v.array(AddIpamOperatingRegionSchema), v.minLength(0), v.maxLength(50)),
        ),
        TagSpecification: v.optional(v.array(v.intersect([TagSpecificationSchema, v.any()]))),
        ClientToken: v.optional(v.string()),
        Action: v.literal('CreateIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        Action: v.literal('CreateIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
