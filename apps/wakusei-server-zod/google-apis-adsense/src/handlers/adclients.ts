import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      adClientId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      includeInactive: z.stringbool().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      adClientId: z.string(),
      adUnitId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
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
    z.object({
      adClientId: z.string(),
      adUnitId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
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
    z.object({
      adClientId: z.string(),
      adUnitId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      adClientId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      adClientId: z.string(),
      customChannelId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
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
    z.object({
      adClientId: z.string(),
      customChannelId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      includeInactive: z.stringbool().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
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
    z.object({
      adClientId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(10000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  )
  .output(UrlChannelsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
