import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AddIpamOperatingRegionSchema, RemoveIpamOperatingRegionSchema } from '../components'

const t = initTRPC.create()

export const ActionModifyIpamRouter = t.router({
  getActionModifyIpam: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        IpamId: z.string(),
        Description: z.string().exactOptional(),
        AddOperatingRegion: z.array(AddIpamOperatingRegionSchema).min(0).max(50).exactOptional(),
        RemoveOperatingRegion: z
          .array(RemoveIpamOperatingRegionSchema)
          .min(0)
          .max(50)
          .exactOptional(),
        Action: z.literal('ModifyIpam'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyIpam: t.procedure
    .input(z.object({ Action: z.literal('ModifyIpam'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
