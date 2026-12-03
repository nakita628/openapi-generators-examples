import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const thumbnailsRouter = t.router({
  getThumbnailsSatelliteArea: t.procedure
    .input(z.object({ area: z.enum(['a', 'e', 'g', 'h', 'p', 's', 'w']) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
