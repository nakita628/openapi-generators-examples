import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AdClientSchema,
  AdClientsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  UrlChannelSchema,
  UrlChannelsSchema,
} from '../components'

export const getAdclients = os
  .route({
    method: 'GET',
    path: '/adclients',
    tags: ['adclients'],
    description: 'List all host ad clients in this AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': type('string'),
    }),
  )
  .output(AdClientsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdclientsAdClientId = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}',
    tags: ['adclients'],
    description: 'Get information about one of the ad clients in the Host AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(AdClientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdclientsAdClientIdCustomchannels = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/customchannels',
    tags: ['customchannels'],
    description: 'List all host custom channels in this AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': type('string'),
    }),
  )
  .output(CustomChannelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdclientsAdClientIdCustomchannels = os
  .route({
    method: 'POST',
    path: '/adclients/{adClientId}/customchannels',
    tags: ['customchannels'],
    description: 'Add a new custom channel to the host AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'code?': type('string').describe(
        'Code of this custom channel, not necessarily unique across ad clients.',
      ),
      'id?': type('string').describe(
        'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      ),
      'kind?': type('string').describe(
        'Kind of resource this is, in this case adsensehost#customChannel.',
      ),
      'name?': type('string').describe('Name of this custom channel.'),
    }),
  )
  .output(CustomChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAdclientsAdClientIdCustomchannels = os
  .route({
    method: 'PUT',
    path: '/adclients/{adClientId}/customchannels',
    tags: ['customchannels'],
    description: 'Update a custom channel in the host AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'code?': type('string').describe(
        'Code of this custom channel, not necessarily unique across ad clients.',
      ),
      'id?': type('string').describe(
        'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      ),
      'kind?': type('string').describe(
        'Kind of resource this is, in this case adsensehost#customChannel.',
      ),
      'name?': type('string').describe('Name of this custom channel.'),
    }),
  )
  .output(CustomChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAdclientsAdClientIdCustomchannels = os
  .route({
    method: 'PATCH',
    path: '/adclients/{adClientId}/customchannels',
    tags: ['customchannels'],
    description:
      'Update a custom channel in the host AdSense account. This method supports patch semantics.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      customChannelId: type('string'),
      'code?': type('string').describe(
        'Code of this custom channel, not necessarily unique across ad clients.',
      ),
      'id?': type('string').describe(
        'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      ),
      'kind?': type('string').describe(
        'Kind of resource this is, in this case adsensehost#customChannel.',
      ),
      'name?': type('string').describe('Name of this custom channel.'),
    }),
  )
  .output(CustomChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdclientsAdClientIdCustomchannelsCustomChannelId = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/customchannels/{customChannelId}',
    tags: ['customchannels'],
    description: 'Get a specific custom channel from the host AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      customChannelId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(CustomChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdclientsAdClientIdCustomchannelsCustomChannelId = os
  .route({
    method: 'DELETE',
    path: '/adclients/{adClientId}/customchannels/{customChannelId}',
    tags: ['customchannels'],
    description: 'Delete a specific custom channel from the host AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      customChannelId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(CustomChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdclientsAdClientIdUrlchannels = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/urlchannels',
    tags: ['urlchannels'],
    description: 'List all host URL channels in the host AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': type('string'),
    }),
  )
  .output(UrlChannelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAdclientsAdClientIdUrlchannels = os
  .route({
    method: 'POST',
    path: '/adclients/{adClientId}/urlchannels',
    tags: ['urlchannels'],
    description: 'Add a new URL channel to the host AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      'id?': type('string').describe(
        'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      ),
      'kind?': type('string').describe(
        'Kind of resource this is, in this case adsensehost#urlChannel.',
      ),
      'urlPattern?': type('string').describe(
        'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
      ),
    }),
  )
  .output(UrlChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAdclientsAdClientIdUrlchannelsUrlChannelId = os
  .route({
    method: 'DELETE',
    path: '/adclients/{adClientId}/urlchannels/{urlChannelId}',
    tags: ['urlchannels'],
    description: 'Delete a URL channel from the host AdSense account.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      adClientId: type('string'),
      urlChannelId: type('string'),
      'alt?': type("'csv' | 'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
    }),
  )
  .output(UrlChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
