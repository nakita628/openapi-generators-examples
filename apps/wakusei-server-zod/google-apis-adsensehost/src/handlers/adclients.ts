import { os } from '@orpc/server'
import * as z from 'zod'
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

export const getAdclientsAdClientId = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}',
    tags: ['adclients'],
    description: 'Get information about one of the ad clients in the Host AdSense account.',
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

export const postAdclientsAdClientIdCustomchannels = os
  .route({
    method: 'POST',
    path: '/adclients/{adClientId}/customchannels',
    tags: ['customchannels'],
    description: 'Add a new custom channel to the host AdSense account.',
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
      code: z
        .string()
        .meta({
          description: 'Code of this custom channel, not necessarily unique across ad clients.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        })
        .exactOptional(),
      kind: z
        .string()
        .default('adsensehost#customChannel')
        .meta({ description: 'Kind of resource this is, in this case adsensehost#customChannel.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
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
    z.object({
      adClientId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      code: z
        .string()
        .meta({
          description: 'Code of this custom channel, not necessarily unique across ad clients.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        })
        .exactOptional(),
      kind: z
        .string()
        .default('adsensehost#customChannel')
        .meta({ description: 'Kind of resource this is, in this case adsensehost#customChannel.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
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
    z.object({
      adClientId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      customChannelId: z.string(),
      code: z
        .string()
        .meta({
          description: 'Code of this custom channel, not necessarily unique across ad clients.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        })
        .exactOptional(),
      kind: z
        .string()
        .default('adsensehost#customChannel')
        .meta({ description: 'Kind of resource this is, in this case adsensehost#customChannel.' })
        .exactOptional(),
      name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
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

export const deleteAdclientsAdClientIdCustomchannelsCustomChannelId = os
  .route({
    method: 'DELETE',
    path: '/adclients/{adClientId}/customchannels/{customChannelId}',
    tags: ['customchannels'],
    description: 'Delete a specific custom channel from the host AdSense account.',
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

export const getAdclientsAdClientIdUrlchannels = os
  .route({
    method: 'GET',
    path: '/adclients/{adClientId}/urlchannels',
    tags: ['urlchannels'],
    description: 'List all host URL channels in the host AdSense account.',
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

export const postAdclientsAdClientIdUrlchannels = os
  .route({
    method: 'POST',
    path: '/adclients/{adClientId}/urlchannels',
    tags: ['urlchannels'],
    description: 'Add a new URL channel to the host AdSense account.',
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
      id: z
        .string()
        .meta({
          description:
            'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
        })
        .exactOptional(),
      kind: z
        .string()
        .default('adsensehost#urlChannel')
        .meta({ description: 'Kind of resource this is, in this case adsensehost#urlChannel.' })
        .exactOptional(),
      urlPattern: z
        .string()
        .meta({
          description:
            'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
        })
        .exactOptional(),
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
    z.object({
      adClientId: z.string(),
      urlChannelId: z.string(),
      alt: z.enum(['csv', 'json']).exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
    }),
  )
  .output(UrlChannelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
