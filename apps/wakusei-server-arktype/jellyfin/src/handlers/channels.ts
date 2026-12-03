import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ChannelFeaturesSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  SortOrderSchema,
} from '../components'

export const getChannels = os
  .route({
    method: 'GET',
    path: '/Channels',
    tags: ['Channel'],
    summary: 'Gets available channels.',
    successDescription: 'Channels returned.',
  })
  .input(
    type({
      'userId?': type('string.uuid'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'supportsLatestItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'supportsMediaDeletion?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'isFavorite?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdFeatures = os
  .route({
    method: 'GET',
    path: '/Channels/{channelId}/Features',
    tags: ['Channel'],
    summary: 'Get channel features.',
    successDescription: 'Channel features returned.',
  })
  .input(type({ channelId: type('string.uuid') }))
  .output(ChannelFeaturesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsChannelIdItems = os
  .route({
    method: 'GET',
    path: '/Channels/{channelId}/Items',
    tags: ['Channel'],
    summary: 'Get channel items.',
    successDescription: 'Channel items returned.',
  })
  .input(
    type({
      channelId: type('string.uuid'),
      'folderId?': type('string.uuid'),
      'userId?': type('string.uuid'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sortOrder?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SortOrderSchema).array(),
      ),
      'filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFilterSchema).array(),
      ),
      'sortBy?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemSortBySchema).array(),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsFeatures = os
  .route({
    method: 'GET',
    path: '/Channels/Features',
    tags: ['Channel'],
    summary: 'Get all channel features.',
    successDescription: 'All channel features returned.',
  })
  .output(type(ChannelFeaturesSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChannelsItemsLatest = os
  .route({
    method: 'GET',
    path: '/Channels/Items/Latest',
    tags: ['Channel'],
    summary: 'Gets latest channel items.',
    successDescription: 'Latest channel items returned.',
  })
  .input(
    type({
      'userId?': type('string.uuid'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFilterSchema).array(),
      ),
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(ItemFieldsSchema).array(),
      ),
      'channelIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string.uuid[]'),
    }),
  )
  .output(BaseItemDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
