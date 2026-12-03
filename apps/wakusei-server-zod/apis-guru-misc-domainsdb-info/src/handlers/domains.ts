import { os } from '@orpc/server'
import * as z from 'zod'
import { SearchResultsSchema, UpdateModelSchema } from '../components'

export const getDomainsSearch = os
  .route({
    method: 'GET',
    path: '/domains/search',
    tags: ['domains/'],
    summary: 'Domains Database Search',
    successDescription: 'Success',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      date: z.string().exactOptional(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
      domain: z.string().exactOptional(),
      zone: z.string().exactOptional(),
      country: z.string().exactOptional(),
      isDead: z.stringbool().exactOptional(),
      A: z.string().exactOptional(),
      NS: z.string().exactOptional(),
      CNAME: z.string().exactOptional(),
      MX: z.string().exactOptional(),
      TXT: z.string().exactOptional(),
    }),
  )
  .output(SearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsTldZoneId = os
  .route({
    method: 'GET',
    path: '/domains/tld/{zone_id}',
    tags: ['domains/'],
    summary: 'Get TLD records',
    successDescription: 'Success',
  })
  .input(
    z.object({
      zone_id: z.string(),
      api_key: z.string().exactOptional(),
      date: z.string().exactOptional(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
      domain: z.string().exactOptional(),
      country: z.string().exactOptional(),
      isDead: z.stringbool().exactOptional(),
      A: z.string().exactOptional(),
      NS: z.string().exactOptional(),
      CNAME: z.string().exactOptional(),
      MX: z.string().exactOptional(),
      TXT: z.string().exactOptional(),
    }),
  )
  .output(SearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsTldZoneIdDownload = os
  .route({
    method: 'GET',
    path: '/domains/tld/{zone_id}/download',
    tags: ['domains/'],
    summary: 'Download Whole Dataset for TLD',
  })
  .input(
    z.object({
      zone_id: z.string(),
      api_key: z.string().exactOptional(),
      date: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsTldZoneIdSearch = os
  .route({
    method: 'GET',
    path: '/domains/tld/{zone_id}/search',
    tags: ['domains/'],
    summary: 'Domains Search for TLD',
    successDescription: 'Success',
  })
  .input(
    z.object({
      zone_id: z.string(),
      api_key: z.string().exactOptional(),
      date: z.string().exactOptional(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
      domain: z.string().exactOptional(),
      country: z.string().exactOptional(),
      isDead: z.stringbool().exactOptional(),
      A: z.string().exactOptional(),
      NS: z.string().exactOptional(),
      CNAME: z.string().exactOptional(),
      MX: z.string().exactOptional(),
      TXT: z.string().exactOptional(),
    }),
  )
  .output(SearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsUpdatesAdded = os
  .route({
    method: 'GET',
    path: '/domains/updates/added',
    tags: ['domains/'],
    summary: 'Get added domains, latest if date not specified',
    successDescription: 'Success',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      date: z.string().exactOptional(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(SearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsUpdatesAddedDownload = os
  .route({
    method: 'GET',
    path: '/domains/updates/added/download',
    tags: ['domains/'],
    summary: 'Download added domains, latest if date not specified',
  })
  .input(z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsUpdatesDeleted = os
  .route({
    method: 'GET',
    path: '/domains/updates/deleted',
    tags: ['domains/'],
    summary: 'Get deleted domains, latest if date not specified',
    successDescription: 'Success',
  })
  .input(
    z.object({
      api_key: z.string().exactOptional(),
      date: z.string().exactOptional(),
      page: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(50)
        .exactOptional(),
    }),
  )
  .output(SearchResultsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsUpdatesDeletedDownload = os
  .route({
    method: 'GET',
    path: '/domains/updates/deleted/download',
    tags: ['domains/'],
    summary: 'Download deleted domains, latest if date not specified',
  })
  .input(z.object({ api_key: z.string().exactOptional(), date: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsUpdatesList = os
  .route({
    method: 'GET',
    path: '/domains/updates/list',
    tags: ['domains/'],
    summary: 'List of updates',
    successDescription: 'Success',
  })
  .input(z.object({ api_key: z.string().exactOptional() }))
  .output(UpdateModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
