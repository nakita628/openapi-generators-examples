import { oc } from '@orpc/contract'
import * as v from 'valibot'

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
      v.object({
        updatedAfter: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00.000Z'),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
  getAssetAssetId: oc
    .route({
      method: 'GET',
      path: '/asset/{assetId}',
      tags: ['Asset'],
      summary: 'Asset Detail',
      description: 'Return the content of the selected asset.',
    })
    .input(
      v.object({
        assetId: v.string(),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
  getAssetAssetIdContributor: oc
    .route({
      method: 'GET',
      path: '/asset/{assetId}/contributor',
      tags: ['Asset'],
      summary: 'Asset Contributors',
      description: 'Return the contributors of the selected asset.',
    })
    .input(
      v.object({
        assetId: v.string(),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
  getCatalogue: oc
    .route({
      method: 'GET',
      path: '/catalogue',
      tags: ['Catalogue'],
      summary: 'Catalogue Collection',
      description: 'Return a collection of Catalogues.',
    })
    .output(v.object({})),
  getCatalogueCatalogueId: oc
    .route({
      method: 'GET',
      path: '/catalogue/{catalogueId}',
      tags: ['Catalogue'],
      summary: 'Catalogue Detail',
      description: 'Return the content of the selected catalogue.',
    })
    .input(v.object({ catalogueId: v.string() }))
    .output(v.object({})),
  getCatalogueCatalogueIdAsset: oc
    .route({
      method: 'GET',
      path: '/catalogue/{catalogueId}/asset',
      tags: ['Catalogue'],
      summary: 'Catalogue Asset Collection',
      description: 'Return the content of the selected catalogue.',
    })
    .input(
      v.object({
        catalogueId: v.string(),
        title: v.optional(v.string()),
        start: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
        ),
        end: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        ),
        updatedAfter: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
              '500',
            ),
            v.metadata({ default: 500 }),
          ),
        ),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
  getCatalogueCatalogueIdAssetAssetId: oc
    .route({
      method: 'GET',
      path: '/catalogue/{catalogueId}/asset/{assetId}',
      tags: ['Catalogue'],
      summary: 'Catalogue Asset Detail',
      description: 'Return the content of the selected catalogue asset.',
    })
    .input(v.object({ catalogueId: v.string(), assetId: v.string() }))
    .output(v.object({})),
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
      v.object({
        platformId: v.optional(v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
        regionId: v.optional(v.optional(v.string(), 'afa4f624-da9b-54ce-b514-570345dbbdce')),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
        date: v.optional(v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15')),
        scheduleStart: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
        ),
        scheduleEnd: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        ),
        scheduleUpdatedSince: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
        ),
      }),
    )
    .output(v.object({})),
  getChannelChannelId: oc
    .route({
      method: 'GET',
      path: '/channel/{channelId}',
      tags: ['Channel'],
      summary: 'Channel Detail',
      description: 'Return the content of the selected channel.',
    })
    .input(
      v.object({
        channelId: v.string(),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
  getContributor: oc
    .route({
      method: 'GET',
      path: '/contributor',
      tags: ['Contributor'],
      summary: 'Contributor Collection',
      description: 'Return a collection of Contributors.',
    })
    .input(
      v.object({
        updatedAfter: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00.000Z'),
        ),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
              '100',
            ),
            v.metadata({ default: 100 }),
          ),
        ),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
  getContributorContributorId: oc
    .route({
      method: 'GET',
      path: '/contributor/{contributorId}',
      tags: ['Contributor'],
      summary: 'Contributor Detail',
      description: 'Return the content of the selected contributor.',
    })
    .input(
      v.object({
        contributorId: v.string(),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
  getFeature: oc
    .route({
      method: 'GET',
      path: '/feature',
      tags: ['Feature'],
      summary: 'Feature Collection',
      description: 'Return a collection of Feature.',
    })
    .input(
      v.object({
        type: v.optional(v.optional(v.string(), 'netflix-monthly')),
        date: v.optional(v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15')),
        start: v.optional(v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-09-15')),
        end: v.optional(v.optional(v.pipe(v.string(), v.regex(/date/)), '2018-10-15')),
      }),
    )
    .output(v.object({})),
  getFeatureType: oc
    .route({
      method: 'GET',
      path: '/feature-type',
      tags: ['Feature'],
      summary: 'Feature Type Collection',
      description: 'Return a collection of Feature Types.',
    })
    .output(v.object({})),
  getFeatureFeatureId: oc
    .route({
      method: 'GET',
      path: '/feature/{featureId}',
      tags: ['Feature'],
      summary: 'Feature Detail',
      description: 'Return the content of the selected feature.',
    })
    .input(v.object({ featureId: v.string() }))
    .output(v.object({})),
  getPlatform: oc
    .route({
      method: 'GET',
      path: '/platform',
      tags: ['Platform'],
      summary: 'Platform Collection',
      description: 'Return a list of available platforms.',
    })
    .input(
      v.object({
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
  getPlatformPlatformId: oc
    .route({
      method: 'GET',
      path: '/platform/{platformId}',
      tags: ['Platform'],
      summary: 'Platform Detail',
      description: 'Return the content of the selected platform.',
    })
    .input(v.object({ platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3') }))
    .output(v.object({})),
  getPlatformPlatformIdRegion: oc
    .route({
      method: 'GET',
      path: '/platform/{platformId}/region',
      tags: ['Platform'],
      summary: 'Platform Region Collection',
      description: 'Return a list of regions for a platform.',
    })
    .input(
      v.object({
        platformId: v.optional(v.string(), 'd3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3'),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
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
      v.object({
        channelId: v.string(),
        start: v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-05T00:00:00'),
        end: v.optional(
          v.optional(v.pipe(v.string(), v.regex(/date-time/)), '2015-05-06T00:00:00'),
        ),
        aliases: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'true',
          ),
        ),
      }),
    )
    .output(v.object({})),
}
