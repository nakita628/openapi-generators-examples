import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EventSchema } from '../components'

const t = initTRPC.create()

export const queryJsonRouter = t.router({
  getQueryJson: t.procedure
    .input(
      z.object({
        name: z.string().exactOptional(),
        latitude: z.string().exactOptional(),
        longitude: z.string().exactOptional(),
        elevation: z.int().exactOptional(),
        sw: z.string().exactOptional(),
        query: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        date_range: z.string().exactOptional(),
        facets: z
          .union([z.literal(0), z.literal(1)])
          .default(0)
          .exactOptional(),
        sort: z.string().exactOptional(),
        limit: z.int().default(20).exactOptional(),
        offset: z.int().default(0).exactOptional(),
      }),
    )
    .output(z.object({ results: z.array(EventSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
