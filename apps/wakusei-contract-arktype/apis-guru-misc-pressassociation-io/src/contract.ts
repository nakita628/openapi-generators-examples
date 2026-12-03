import { oc } from '@orpc/contract'
import { type } from 'arktype'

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
      type({
        'updatedAfter?': type('string').and(/date-time/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
  getAssetAssetId: oc
    .route({
      method: 'GET',
      path: '/asset/{assetId}',
      tags: ['Asset'],
      summary: 'Asset Detail',
      description: 'Return the content of the selected asset.',
    })
    .input(
      type({
        assetId: type('string'),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
  getAssetAssetIdContributor: oc
    .route({
      method: 'GET',
      path: '/asset/{assetId}/contributor',
      tags: ['Asset'],
      summary: 'Asset Contributors',
      description: 'Return the contributors of the selected asset.',
    })
    .input(
      type({
        assetId: type('string'),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
  getCatalogue: oc
    .route({
      method: 'GET',
      path: '/catalogue',
      tags: ['Catalogue'],
      summary: 'Catalogue Collection',
      description: 'Return a collection of Catalogues.',
    })
    .output(type({})),
  getCatalogueCatalogueId: oc
    .route({
      method: 'GET',
      path: '/catalogue/{catalogueId}',
      tags: ['Catalogue'],
      summary: 'Catalogue Detail',
      description: 'Return the content of the selected catalogue.',
    })
    .input(type({ catalogueId: type('string') }))
    .output(type({})),
  getCatalogueCatalogueIdAsset: oc
    .route({
      method: 'GET',
      path: '/catalogue/{catalogueId}/asset',
      tags: ['Catalogue'],
      summary: 'Catalogue Asset Collection',
      description: 'Return the content of the selected catalogue.',
    })
    .input(
      type({
        catalogueId: type('string'),
        'title?': type('string'),
        'start?': type('string').and(/date-time/),
        'end?': type('string').and(/date-time/),
        'updatedAfter?': type('string').and(/date-time/),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
  getCatalogueCatalogueIdAssetAssetId: oc
    .route({
      method: 'GET',
      path: '/catalogue/{catalogueId}/asset/{assetId}',
      tags: ['Catalogue'],
      summary: 'Catalogue Asset Detail',
      description: 'Return the content of the selected catalogue asset.',
    })
    .input(type({ catalogueId: type('string'), assetId: type('string') }))
    .output(type({})),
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
      type({
        'platformId?': type('string'),
        'regionId?': type('string'),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'date?': type('string').and(/date/),
        'scheduleStart?': type('string').and(/date-time/),
        'scheduleEnd?': type('string').and(/date-time/),
        'scheduleUpdatedSince?': type('string').and(/date-time/),
      }),
    )
    .output(type({})),
  getChannelChannelId: oc
    .route({
      method: 'GET',
      path: '/channel/{channelId}',
      tags: ['Channel'],
      summary: 'Channel Detail',
      description: 'Return the content of the selected channel.',
    })
    .input(
      type({
        channelId: type('string'),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
  getContributor: oc
    .route({
      method: 'GET',
      path: '/contributor',
      tags: ['Contributor'],
      summary: 'Contributor Collection',
      description: 'Return a collection of Contributors.',
    })
    .input(
      type({
        'updatedAfter?': type('string').and(/date-time/),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
  getContributorContributorId: oc
    .route({
      method: 'GET',
      path: '/contributor/{contributorId}',
      tags: ['Contributor'],
      summary: 'Contributor Detail',
      description: 'Return the content of the selected contributor.',
    })
    .input(
      type({
        contributorId: type('string'),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
  getFeature: oc
    .route({
      method: 'GET',
      path: '/feature',
      tags: ['Feature'],
      summary: 'Feature Collection',
      description: 'Return a collection of Feature.',
    })
    .input(
      type({
        'type?': type('string'),
        'date?': type('string').and(/date/),
        'start?': type('string').and(/date/),
        'end?': type('string').and(/date/),
      }),
    )
    .output(type({})),
  getFeatureType: oc
    .route({
      method: 'GET',
      path: '/feature-type',
      tags: ['Feature'],
      summary: 'Feature Type Collection',
      description: 'Return a collection of Feature Types.',
    })
    .output(type({})),
  getFeatureFeatureId: oc
    .route({
      method: 'GET',
      path: '/feature/{featureId}',
      tags: ['Feature'],
      summary: 'Feature Detail',
      description: 'Return the content of the selected feature.',
    })
    .input(type({ featureId: type('string') }))
    .output(type({})),
  getPlatform: oc
    .route({
      method: 'GET',
      path: '/platform',
      tags: ['Platform'],
      summary: 'Platform Collection',
      description: 'Return a list of available platforms.',
    })
    .input(
      type({
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
  getPlatformPlatformId: oc
    .route({
      method: 'GET',
      path: '/platform/{platformId}',
      tags: ['Platform'],
      summary: 'Platform Detail',
      description: 'Return the content of the selected platform.',
    })
    .input(type({ platformId: type('string') }))
    .output(type({})),
  getPlatformPlatformIdRegion: oc
    .route({
      method: 'GET',
      path: '/platform/{platformId}/region',
      tags: ['Platform'],
      summary: 'Platform Region Collection',
      description: 'Return a list of regions for a platform.',
    })
    .input(
      type({
        platformId: type('string'),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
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
      type({
        channelId: type('string'),
        start: type('string').and(/date-time/),
        'end?': type('string').and(/date-time/),
        'aliases?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(type({})),
}
