import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const thumbnailsRouter = t.router({
  getThumbnailsSatelliteArea: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ area: Schema.Literals(['a', 'e', 'g', 'h', 'p', 's', 'w']) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
