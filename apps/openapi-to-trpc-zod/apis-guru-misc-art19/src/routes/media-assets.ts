import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinksSchema, MediaAssetSchema, ResourceLinkSchema } from '../components'

const t = initTRPC.create()

export const mediaAssetsRouter = t.router({
  getMediaAssets: t.procedure
    .input(
      z.object({ 'ids[]': z.array(z.uuid()).refine((val) => new Set(val).size === val.length) }),
    )
    .output(
      z.object({
        data: z.array(MediaAssetSchema).exactOptional(),
        links: LinksSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMediaAssetsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(
      z.object({
        data: MediaAssetSchema.exactOptional(),
        links: ResourceLinkSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
