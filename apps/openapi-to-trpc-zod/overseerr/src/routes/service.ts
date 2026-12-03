import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
  SonarrSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const serviceRouter = t.router({
  getServiceRadarr: t.procedure.output(z.array(RadarrSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServiceRadarrRadarrId: t.procedure
    .input(z.object({ radarrId: z.number().meta({ examples: [0] }) }))
    .output(
      z.object({
        server: RadarrSettingsSchema.exactOptional(),
        profiles: ServiceProfileSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceSonarr: t.procedure.output(z.array(SonarrSettingsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServiceSonarrSonarrId: t.procedure
    .input(z.object({ sonarrId: z.number().meta({ examples: [0] }) }))
    .output(
      z.object({
        server: SonarrSettingsSchema.exactOptional(),
        profiles: ServiceProfileSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceSonarrLookupTmdbId: t.procedure
    .input(z.object({ tmdbId: z.number().meta({ examples: [0] }) }))
    .output(z.array(SonarrSeriesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
