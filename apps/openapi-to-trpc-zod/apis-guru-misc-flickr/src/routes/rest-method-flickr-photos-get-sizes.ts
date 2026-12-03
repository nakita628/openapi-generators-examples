import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SizeSchema, StatSchema } from '../components'

const t = initTRPC.create()

export const restMethodFlickrPhotosGetSizesRouter = t.router({
  getRestMethodFlickrPhotosGetSizes: t.procedure
    .input(z.object({ api_key: z.string(), photo_id: z.string().regex(/^[0-9]+$/) }))
    .output(
      z.object({
        sizes: z
          .object({
            canblog: z.number().exactOptional(),
            candownload: z.number().exactOptional(),
            canprint: z.number().exactOptional(),
            sizes: z.array(SizeSchema).exactOptional(),
          })
          .exactOptional(),
        stat: StatSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
