import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
  SonarrSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const serviceRouter = t.router({
  getServiceRadarr: t.procedure.output(v.array(RadarrSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServiceRadarrRadarrId: t.procedure
    .input(v.object({ radarrId: v.pipe(v.number(), v.metadata({ examples: [0] })) }))
    .output(v.partial(v.object({ server: RadarrSettingsSchema, profiles: ServiceProfileSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceSonarr: t.procedure.output(v.array(SonarrSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServiceSonarrSonarrId: t.procedure
    .input(v.object({ sonarrId: v.pipe(v.number(), v.metadata({ examples: [0] })) }))
    .output(v.partial(v.object({ server: SonarrSettingsSchema, profiles: ServiceProfileSchema })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceSonarrLookupTmdbId: t.procedure
    .input(v.object({ tmdbId: v.pipe(v.number(), v.metadata({ examples: [0] })) }))
    .output(v.array(SonarrSeriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
