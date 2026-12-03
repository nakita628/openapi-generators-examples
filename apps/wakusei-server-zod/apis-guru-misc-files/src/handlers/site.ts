import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiKeyEntitySchema,
  DnsRecordEntitySchema,
  IpAddressEntitySchema,
  SiteEntitySchema,
  StatusEntitySchema,
  UsageSnapshotEntitySchema,
} from '../components'

export const getSite = os
  .route({
    method: 'GET',
    path: '/site',
    tags: ['site'],
    summary: 'Show site settings',
    description: 'Show site settings',
    successDescription: 'The Site object.',
  })
  .output(SiteEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchSite = os
  .route({
    method: 'PATCH',
    path: '/site',
    tags: ['site'],
    summary: 'Update site settings.',
    description: 'Update site settings.',
    successDescription: 'The Site object.',
  })
  .output(SiteEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSiteApiKeys = os
  .route({
    method: 'GET',
    path: '/site/api_keys',
    tags: ['site'],
    summary: 'List Api Keys',
    description: 'List Api Keys',
    successDescription: 'A list of ApiKeys objects.',
  })
  .input(
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
    }),
  )
  .output(z.array(ApiKeyEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSiteApiKeys = os
  .route({
    method: 'POST',
    path: '/site/api_keys',
    tags: ['site'],
    summary: 'Create Api Key',
    description: 'Create Api Key',
    successStatus: 201,
    successDescription: 'The ApiKeys object.',
  })
  .output(ApiKeyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSiteDnsRecords = os
  .route({
    method: 'GET',
    path: '/site/dns_records',
    tags: ['site'],
    summary: 'Show site DNS configuration.',
    description: 'Show site DNS configuration.',
    successDescription: 'A list of DnsRecords objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(DnsRecordEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSiteIpAddresses = os
  .route({
    method: 'GET',
    path: '/site/ip_addresses',
    tags: ['site'],
    summary: 'List IP Addresses associated with the current site',
    description: 'List IP Addresses associated with the current site',
    successDescription: 'A list of IpAddresses objects.',
  })
  .input(
    z.object({
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(IpAddressEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSiteTestWebhook = os
  .route({
    method: 'POST',
    path: '/site/test-webhook',
    tags: ['site'],
    summary: 'Test webhook.',
    description: 'Test webhook.',
    successDescription: 'The Behaviors object.',
  })
  .output(StatusEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSiteUsage = os
  .route({
    method: 'GET',
    path: '/site/usage',
    tags: ['site'],
    summary: 'Get the most recent usage snapshot (usage data for billing purposes) for a Site.',
    description: 'Get the most recent usage snapshot (usage data for billing purposes) for a Site.',
    successDescription: 'The Site object.',
  })
  .output(UsageSnapshotEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
