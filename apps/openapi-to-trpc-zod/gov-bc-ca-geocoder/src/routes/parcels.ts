import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const parcelsRouter = t.router({
  getParcelsPidsSiteIDOutputFormat: t.procedure
    .input(
      z.object({
        siteID: z.string(),
        outputFormat: z
          .enum(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz'])
          .default('json'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
