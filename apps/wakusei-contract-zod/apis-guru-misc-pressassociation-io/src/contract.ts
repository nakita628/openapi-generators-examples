import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getAsset: oc
    .route({
      method: 'GET',
      path: '/asset',
      tags: ['Asset'],
      summary: 'Asset Collection',
      description: 'Return a collection of Assets.',
    })
    .input(
      z.object({
        updatedAfter: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00.000Z')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        aliases: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.object({})),
  getAssetAssetId: oc
    .route({
      method: 'GET',
      path: '/asset/{assetId}',
      tags: ['Asset'],
      summary: 'Asset Detail',
      description: 'Return the content of the selected asset.',
    })
    .input(z.object({ assetId: z.string(), aliases: z.stringbool().default(true).exactOptional() }))
    .output(z.object({})),
  getAssetAssetIdContributor: oc
    .route({
      method: 'GET',
      path: '/asset/{assetId}/contributor',
      tags: ['Asset'],
      summary: 'Asset Contributors',
      description: 'Return the contributors of the selected asset.',
    })
    .input(z.object({ assetId: z.string(), aliases: z.stringbool().default(true).exactOptional() }))
    .output(z.object({})),
  getCatalogue: oc
    .route({
      method: 'GET',
      path: '/catalogue',
      tags: ['Catalogue'],
      summary: 'Catalogue Collection',
      description: 'Return a collection of Catalogues.',
    })
    .output(z.object({})),
  getCatalogueCatalogueId: oc
    .route({
      method: 'GET',
      path: '/catalogue/{catalogueId}',
      tags: ['Catalogue'],
      summary: 'Catalogue Detail',
      description: 'Return the content of the selected catalogue.',
    })
    .input(z.object({ catalogueId: z.string() }))
    .output(z.object({})),
  getCatalogueCatalogueIdAsset: oc
    .route({
      method: 'GET',
      path: '/catalogue/{catalogueId}/asset',
      tags: ['Catalogue'],
      summary: 'Catalogue Asset Collection',
      description: 'Return the content of the selected catalogue.',
    })
    .input(
      z.object({
        catalogueId: z.string(),
        title: z.string().exactOptional(),
        start: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00')
          .exactOptional(),
        end: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        updatedAfter: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .default(500)
          .exactOptional(),
        aliases: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.object({})),
  getCatalogueCatalogueIdAssetAssetId: oc
    .route({
      method: 'GET',
      path: '/catalogue/{catalogueId}/asset/{assetId}',
      tags: ['Catalogue'],
      summary: 'Catalogue Asset Detail',
      description: 'Return the content of the selected catalogue asset.',
    })
    .input(z.object({ catalogueId: z.string(), assetId: z.string() }))
    .output(z.object({})),
  getChannel: oc
    .route({
      method: 'GET',
      path: '/channel',
      tags: ['Channel'],
      summary: 'Channel Collection',
      description:
        'If you are interested in a list of channels that have had there schedule updated you can filter by the following query params.\n - scheduleStart\n - scheduleEnd\n - scheduleUpdatedSince\n\nadding these query params will filter the channel collection to only return channels that have been updated within the given range, updatedSince stores the state of your previous call.\n\nExample Usage: Every 10 minutes get me the channels that have updated schedules for the next 2 weeks.\n\n/channel?platform={uuid}&scheduleStart={today}&scheduleEnd={today + 2 weeks}&updatedSince={10 minutes ago}\n\nAlso please note epg numbers are only exposed when a platform and region are passed to the query.',
    })
    .input(
      z.object({
        platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3').exactOptional(),
        regionId: z.string().default('afa4f624-da9b-54ce-b514-570345dbbdce').exactOptional(),
        aliases: z.stringbool().default(true).exactOptional(),
        date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
        scheduleStart: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00')
          .exactOptional(),
        scheduleEnd: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        scheduleUpdatedSince: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00')
          .exactOptional(),
      }),
    )
    .output(z.object({})),
  getChannelChannelId: oc
    .route({
      method: 'GET',
      path: '/channel/{channelId}',
      tags: ['Channel'],
      summary: 'Channel Detail',
      description: 'Return the content of the selected channel.',
    })
    .input(
      z.object({ channelId: z.string(), aliases: z.stringbool().default(true).exactOptional() }),
    )
    .output(z.object({})),
  getContributor: oc
    .route({
      method: 'GET',
      path: '/contributor',
      tags: ['Contributor'],
      summary: 'Contributor Collection',
      description: 'Return a collection of Contributors.',
    })
    .input(
      z.object({
        updatedAfter: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00.000Z')
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .exactOptional(),
        aliases: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.object({})),
  getContributorContributorId: oc
    .route({
      method: 'GET',
      path: '/contributor/{contributorId}',
      tags: ['Contributor'],
      summary: 'Contributor Detail',
      description: 'Return the content of the selected contributor.',
    })
    .input(
      z.object({
        contributorId: z.string(),
        aliases: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.object({})),
  getFeature: oc
    .route({
      method: 'GET',
      path: '/feature',
      tags: ['Feature'],
      summary: 'Feature Collection',
      description: 'Return a collection of Feature.',
    })
    .input(
      z.object({
        type: z.string().default('netflix-monthly').exactOptional(),
        date: z.string().regex(/date/).default('2018-09-15').exactOptional(),
        start: z.string().regex(/date/).default('2018-09-15').exactOptional(),
        end: z.string().regex(/date/).default('2018-10-15').exactOptional(),
      }),
    )
    .output(z.object({})),
  getFeatureType: oc
    .route({
      method: 'GET',
      path: '/feature-type',
      tags: ['Feature'],
      summary: 'Feature Type Collection',
      description: 'Return a collection of Feature Types.',
    })
    .output(z.object({})),
  getFeatureFeatureId: oc
    .route({
      method: 'GET',
      path: '/feature/{featureId}',
      tags: ['Feature'],
      summary: 'Feature Detail',
      description: 'Return the content of the selected feature.',
    })
    .input(z.object({ featureId: z.string() }))
    .output(z.object({})),
  getPlatform: oc
    .route({
      method: 'GET',
      path: '/platform',
      tags: ['Platform'],
      summary: 'Platform Collection',
      description: 'Return a list of available platforms.',
    })
    .input(z.object({ aliases: z.stringbool().default(true).exactOptional() }))
    .output(z.object({})),
  getPlatformPlatformId: oc
    .route({
      method: 'GET',
      path: '/platform/{platformId}',
      tags: ['Platform'],
      summary: 'Platform Detail',
      description: 'Return the content of the selected platform.',
    })
    .input(z.object({ platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }))
    .output(z.object({})),
  getPlatformPlatformIdRegion: oc
    .route({
      method: 'GET',
      path: '/platform/{platformId}/region',
      tags: ['Platform'],
      summary: 'Platform Region Collection',
      description: 'Return a list of regions for a platform.',
    })
    .input(
      z.object({
        platformId: z.string().default('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3'),
        aliases: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.object({})),
  getSchedule: oc
    .route({
      method: 'GET',
      path: '/schedule',
      tags: ['Schedule'],
      summary: 'Schedule Collection',
      description:
        'The schedule endpoint produces a linear TV schedule for a given channel and date range.\n\n - The date range supplied must be no larger than 21 days.\n - If no end data is passed the API will default to start date + 24 hours.',
    })
    .input(
      z.object({
        channelId: z.string(),
        start: z
          .string()
          .regex(/date-time/)
          .default('2015-05-05T00:00:00'),
        end: z
          .string()
          .regex(/date-time/)
          .default('2015-05-06T00:00:00')
          .exactOptional(),
        aliases: z.stringbool().default(true).exactOptional(),
      }),
    )
    .output(z.object({})),
}
