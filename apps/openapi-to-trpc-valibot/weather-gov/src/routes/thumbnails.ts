import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const thumbnailsRouter = t.router({
  getThumbnailsSatelliteArea: t.procedure
    .input(v.object({ area: v.picklist(['a', 'e', 'g', 'h', 'p', 's', 'w']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
