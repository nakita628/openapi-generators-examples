import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      user_id: v.optional(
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
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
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
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
    }),
  )
  .output(v.array(ApiKeyEntitySchema))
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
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
      ),
    }),
  )
  .output(v.array(DnsRecordEntitySchema))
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
    v.object({
      cursor: v.optional(v.string()),
      per_page: v.optional(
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
      ),
    }),
  )
  .output(v.array(IpAddressEntitySchema))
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
