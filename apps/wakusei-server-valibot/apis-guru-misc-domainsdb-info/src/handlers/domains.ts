import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      api_key: v.optional(v.string()),
      date: v.optional(v.string()),
      page: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      domain: v.optional(v.string()),
      zone: v.optional(v.string()),
      country: v.optional(v.string()),
      isDead: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      A: v.optional(v.string()),
      NS: v.optional(v.string()),
      CNAME: v.optional(v.string()),
      MX: v.optional(v.string()),
      TXT: v.optional(v.string()),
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
    v.object({
      zone_id: v.string(),
      api_key: v.optional(v.string()),
      date: v.optional(v.string()),
      page: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      domain: v.optional(v.string()),
      country: v.optional(v.string()),
      isDead: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      A: v.optional(v.string()),
      NS: v.optional(v.string()),
      CNAME: v.optional(v.string()),
      MX: v.optional(v.string()),
      TXT: v.optional(v.string()),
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
    v.object({
      zone_id: v.string(),
      api_key: v.optional(v.string()),
      date: v.optional(v.string()),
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
    v.object({
      zone_id: v.string(),
      api_key: v.optional(v.string()),
      date: v.optional(v.string()),
      page: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      domain: v.optional(v.string()),
      country: v.optional(v.string()),
      isDead: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      A: v.optional(v.string()),
      NS: v.optional(v.string()),
      CNAME: v.optional(v.string()),
      MX: v.optional(v.string()),
      TXT: v.optional(v.string()),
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
    v.object({
      api_key: v.optional(v.string()),
      date: v.optional(v.string()),
      page: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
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
  .input(v.object({ api_key: v.optional(v.string()), date: v.optional(v.string()) }))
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
    v.object({
      api_key: v.optional(v.string()),
      date: v.optional(v.string()),
      page: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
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
  .input(v.object({ api_key: v.optional(v.string()), date: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsUpdatesList = os
  .route({
    method: 'GET',
    path: '/domains/updates/list',
    tags: ['domains/'],
    summary: 'List of updates',
    successDescription: 'Success',
  })
  .input(v.object({ api_key: v.optional(v.string()) }))
  .output(UpdateModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
