import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
  SonarrSettingsSchema,
} from '../components'

const t = initTRPC.create()

export const serviceRouter = t.router({
  getServiceRadarr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(RadarrSettingsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceRadarrRadarrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ radarrId: Schema.Number.annotate({ jsonSchemaExamples: [0] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          server: Schema.optionalKey(RadarrSettingsSchema),
          profiles: Schema.optionalKey(ServiceProfileSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceSonarr: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(SonarrSettingsSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceSonarrSonarrId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ sonarrId: Schema.Number.annotate({ jsonSchemaExamples: [0] }) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          server: Schema.optionalKey(SonarrSettingsSchema),
          profiles: Schema.optionalKey(ServiceProfileSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceSonarrLookupTmdbId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ tmdbId: Schema.Number.annotate({ jsonSchemaExamples: [0] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SonarrSeriesSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
