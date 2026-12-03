import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyIpamResourceDiscoveryRouter = t.router({
  getActionModifyIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamResourceDiscoveryId: v.string(),
        Description: v.optional(v.string()),
        AddOperatingRegion: v.optional(
          v.pipe(v.array(AddIpamOperatingRegionSchema), v.minLength(0), v.maxLength(50)),
        ),
        RemoveOperatingRegion: v.optional(
          v.pipe(v.array(RemoveIpamOperatingRegionSchema), v.minLength(0), v.maxLength(50)),
        ),
        Action: v.literal('ModifyIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpamResourceDiscovery: t.procedure
    .input(
      v.object({
        Action: v.literal('ModifyIpamResourceDiscovery'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
