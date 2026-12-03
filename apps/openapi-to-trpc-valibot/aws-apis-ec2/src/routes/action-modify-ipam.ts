import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyIpamRouter = t.router({
  getActionModifyIpam: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        IpamId: v.string(),
        Description: v.optional(v.string()),
        AddOperatingRegion: v.optional(
          v.pipe(v.array(AddIpamOperatingRegionSchema), v.minLength(0), v.maxLength(50)),
        ),
        RemoveOperatingRegion: v.optional(
          v.pipe(v.array(RemoveIpamOperatingRegionSchema), v.minLength(0), v.maxLength(50)),
        ),
        Action: v.literal('ModifyIpam'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpam: t.procedure
    .input(v.object({ Action: v.literal('ModifyIpam'), Version: v.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
