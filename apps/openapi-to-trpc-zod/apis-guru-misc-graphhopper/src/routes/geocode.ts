import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GeocodingResponseSchema } from '../components'

const t = initTRPC.create()

export const geocodeRouter = t.router({
  getGeocode: t.procedure
    .input(
      z.object({
        q: z.string().exactOptional(),
        locale: z.string().default('en').exactOptional(),
        limit: z.int32().default(10).exactOptional(),
        reverse: z.boolean().default(false).exactOptional(),
        debug: z.boolean().default(false).exactOptional(),
        point: z.string().exactOptional(),
        provider: z.string().default('default').exactOptional(),
      }),
    )
    .output(GeocodingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
