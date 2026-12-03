import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(10000),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(10000),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('Code of this custom channel, not necessarily unique across ad clients.'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adsensehost#customChannel'),
          v.description('Kind of resource this is, in this case adsensehost#customChannel.'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of this custom channel.'))),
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
    v.object({
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('Code of this custom channel, not necessarily unique across ad clients.'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adsensehost#customChannel'),
          v.description('Kind of resource this is, in this case adsensehost#customChannel.'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of this custom channel.'))),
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
    v.object({
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      customChannelId: v.string(),
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('Code of this custom channel, not necessarily unique across ad clients.'),
        ),
      ),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adsensehost#customChannel'),
          v.description('Kind of resource this is, in this case adsensehost#customChannel.'),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('Name of this custom channel.'))),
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
    v.object({
      adClientId: v.string(),
      customChannelId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      adClientId: v.string(),
      customChannelId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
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
    v.object({
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      maxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(10000),
        ),
      ),
      pageToken: v.optional(v.string()),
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
    v.object({
      adClientId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
          ),
        ),
      ),
      kind: v.optional(
        v.pipe(
          v.optional(v.string(), 'adsensehost#urlChannel'),
          v.description('Kind of resource this is, in this case adsensehost#urlChannel.'),
        ),
      ),
      urlPattern: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
          ),
        ),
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
    v.object({
      adClientId: v.string(),
      urlChannelId: v.string(),
      alt: v.optional(v.picklist(['csv', 'json'])),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  )
  .output(UrlChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
