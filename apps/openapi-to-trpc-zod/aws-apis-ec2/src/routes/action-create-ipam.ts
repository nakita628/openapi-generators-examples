import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AddIpamOperatingRegionSchema, TagSpecificationSchema } from '../components'

const t = initTRPC.create()

export const ActionCreateIpamRouter = t.router({
  getActionCreateIpam: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        Description: z.string().exactOptional(),
        OperatingRegion: z.array(AddIpamOperatingRegionSchema).min(0).max(50).exactOptional(),
        TagSpecification: z.array(z.intersection(TagSpecificationSchema, z.any())).exactOptional(),
        ClientToken: z.string().exactOptional(),
        Action: z.literal('CreateIpam'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateIpam: t.procedure
    .input(z.object({ Action: z.literal('CreateIpam'), Version: z.literal('2016-11-15') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
