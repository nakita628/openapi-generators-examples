import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CacheImageResponseSchema } from '../components'

const t = initTRPC.create()

export const imageRouter = t.router({
  getImageCacheCarListingIDImageID: t.procedure
    .input(
      z.object({ api_key: z.string().exactOptional(), listingID: z.string(), imageID: z.string() }),
    )
    .output(CacheImageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
