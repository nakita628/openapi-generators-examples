import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CacheImageResponseSchema } from '../components'

const t = initTRPC.create()

export const imageRouter = t.router({
  getImageCacheCarListingIDImageID: t.procedure
    .input(
      v.object({ api_key: v.optional(v.string()), listingID: v.string(), imageID: v.string() }),
    )
    .output(CacheImageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
