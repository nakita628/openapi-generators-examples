import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const parcelsRouter = t.router({
  getParcelsPidsSiteIDOutputFormat: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          siteID: Schema.String,
          outputFormat: Schema.Literals([
            'json',
            'geojson',
            'xhtml',
            'kml',
            'gml',
            'csv',
            'shpz',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('json'))),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
