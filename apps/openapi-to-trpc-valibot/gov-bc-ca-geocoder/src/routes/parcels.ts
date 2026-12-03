import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const parcelsRouter = t.router({
  getParcelsPidsSiteIDOutputFormat: t.procedure
    .input(
      v.object({
        siteID: v.string(),
        outputFormat: v.optional(
          v.picklist(['json', 'geojson', 'xhtml', 'kml', 'gml', 'csv', 'shpz']),
          'json',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
