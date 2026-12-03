import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AdClientsSchema,
  AdCodeSchema,
  AdUnitSchema,
  AdUnitsSchema,
  CustomChannelSchema,
  CustomChannelsSchema,
  UrlChannelsSchema,
} from '../components'

export const getAdclients = os
  .route({
    method: 'GET',
    path: '/adclients',
    tags: ['adclients'],
    description: 'List all ad clients in this AdSense account.',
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

export const getAdclientsAdClientIdAdunits = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/adunits',
    tags: ['adunits'],
    description: 'List all ad units in the specified ad client for this AdSense account.',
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
      includeInactive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .output(AdUnitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdclientsAdClientIdAdunitsAdUnitId = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/adunits/{adUnitId}',
    tags: ['adunits'],
    description: 'Gets the specified ad unit in the specified ad client.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      adClientId: v.string(),
      adUnitId: v.string(),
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
  .output(AdUnitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdclientsAdClientIdAdunitsAdUnitIdAdcode = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/adunits/{adUnitId}/adcode',
    tags: ['adunits'],
    description: 'Get ad code for the specified ad unit.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      adClientId: v.string(),
      adUnitId: v.string(),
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
  .output(AdCodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdclientsAdClientIdAdunitsAdUnitIdCustomchannels = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/adunits/{adUnitId}/customchannels',
    tags: ['adunits'],
    description: 'List all custom channels which the specified ad unit belongs to.',
    successDescription: 'Successful response',
  })
  .input(
    v.object({
      adClientId: v.string(),
      adUnitId: v.string(),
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

export const getAdclientsAdClientIdCustomchannels = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/customchannels',
    tags: ['customchannels'],
    description: 'List all custom channels in the specified ad client for this AdSense account.',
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

export const getAdclientsAdClientIdCustomchannelsCustomChannelId = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/customchannels/{customChannelId}',
    tags: ['customchannels'],
    description: 'Get the specified custom channel from the specified ad client.',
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

export const getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunits = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/customchannels/{customChannelId}/adunits',
    tags: ['customchannels'],
    description: 'List all ad units in the specified custom channel.',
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
      includeInactive: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .output(AdUnitsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAdclientsAdClientIdUrlchannels = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/urlchannels',
    tags: ['urlchannels'],
    description: 'List all URL channels in the specified ad client for this AdSense account.',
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
