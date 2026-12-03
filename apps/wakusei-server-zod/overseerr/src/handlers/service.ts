import { os } from '@orpc/server'
import * as z from 'zod'
import {
  RadarrSettingsSchema,
  ServiceProfileSchema,
  SonarrSeriesSchema,
  SonarrSettingsSchema,
} from '../components'

export const getServiceRadarr = os
  .route({
    method: 'GET',
    path: '/service/radarr',
    tags: ['service'],
    summary: 'Get non-sensitive Radarr server list',
    description: 'Returns a list of Radarr server IDs and names in a JSON object.',
    successDescription: 'Request successful',
  })
  .output(z.array(RadarrSettingsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceRadarrRadarrId = os
  .route({
    method: 'GET',
    path: '/service/radarr/{radarrId}',
    tags: ['service'],
    summary: 'Get Radarr server quality profiles and root folders',
    description:
      "Returns a Radarr server's quality profile and root folder details in a JSON object.",
    successDescription: 'Request successful',
  })
  .input(
    z.object({
      radarrId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] }),
    }),
  )
  .output(
    z.object({
      server: RadarrSettingsSchema.exactOptional(),
      profiles: ServiceProfileSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceSonarr = os
  .route({
    method: 'GET',
    path: '/service/sonarr',
    tags: ['service'],
    summary: 'Get non-sensitive Sonarr server list',
    description: 'Returns a list of Sonarr server IDs and names in a JSON object.',
    successDescription: 'Request successful',
  })
  .output(z.array(SonarrSettingsSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceSonarrSonarrId = os
  .route({
    method: 'GET',
    path: '/service/sonarr/{sonarrId}',
    tags: ['service'],
    summary: 'Get Sonarr server quality profiles and root folders',
    description:
      "Returns a Sonarr server's quality profile and root folder details in a JSON object.",
    successDescription: 'Request successful',
  })
  .input(
    z.object({
      sonarrId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] }),
    }),
  )
  .output(
    z.object({
      server: SonarrSettingsSchema.exactOptional(),
      profiles: ServiceProfileSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getServiceSonarrLookupTmdbId = os
  .route({
    method: 'GET',
    path: '/service/sonarr/lookup/{tmdbId}',
    tags: ['service'],
    summary: 'Get series from Sonarr',
    description: 'Returns a list of series returned by searching for the name in Sonarr.',
    successDescription: 'Request successful',
  })
  .input(
    z.object({
      tmdbId: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ examples: [0] }),
    }),
  )
  .output(z.array(SonarrSeriesSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
