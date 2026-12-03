import { oc } from '@orpc/contract'
import * as v from 'valibot'
import {
  APIKeyInfoSchema,
  SearchResultsSchema,
  UpdateModelSchema,
  ZoneInfoSchema,
  ZoneStatsSchema,
} from './components'

export const contract = {
  getDomainsSearch: oc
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
    .output(SearchResultsSchema),
  getDomainsTldZoneId: oc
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
    .output(SearchResultsSchema),
  getDomainsTldZoneIdDownload: oc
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
    ),
  getDomainsTldZoneIdSearch: oc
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
    .output(SearchResultsSchema),
  getDomainsUpdatesAdded: oc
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
    .output(SearchResultsSchema),
  getDomainsUpdatesAddedDownload: oc
    .route({
      method: 'GET',
      path: '/domains/updates/added/download',
      tags: ['domains/'],
      summary: 'Download added domains, latest if date not specified',
    })
    .input(v.object({ api_key: v.optional(v.string()), date: v.optional(v.string()) })),
  getDomainsUpdatesDeleted: oc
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
    .output(SearchResultsSchema),
  getDomainsUpdatesDeletedDownload: oc
    .route({
      method: 'GET',
      path: '/domains/updates/deleted/download',
      tags: ['domains/'],
      summary: 'Download deleted domains, latest if date not specified',
    })
    .input(v.object({ api_key: v.optional(v.string()), date: v.optional(v.string()) })),
  getDomainsUpdatesList: oc
    .route({
      method: 'GET',
      path: '/domains/updates/list',
      tags: ['domains/'],
      summary: 'List of updates',
      successDescription: 'Success',
    })
    .input(v.object({ api_key: v.optional(v.string()) }))
    .output(UpdateModelSchema),
  getInfoApi: oc
    .route({ method: 'GET', path: '/info/api', tags: ['info/'], successDescription: 'Success' })
    .input(v.object({ api_key: v.optional(v.string()) }))
    .output(APIKeyInfoSchema),
  getInfoStat: oc
    .route({
      method: 'GET',
      path: '/info/stat/',
      tags: ['info/'],
      summary: 'Returns overall stagtistics',
      successDescription: 'Success',
    })
    .input(
      v.object({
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
    .output(v.array(ZoneStatsSchema)),
  getInfoStatZone: oc
    .route({
      method: 'GET',
      path: '/info/stat/{zone}',
      tags: ['info/'],
      summary: 'Returns statistics for specific zone',
      successDescription: 'Success',
    })
    .input(
      v.object({
        zone: v.string(),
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
    .output(ZoneStatsSchema),
  getInfoTld: oc
    .route({
      method: 'GET',
      path: '/info/tld/',
      tags: ['info/'],
      summary: 'Returns overall Tld info',
      successDescription: 'Success',
    })
    .output(v.array(ZoneInfoSchema)),
  getInfoTldZone: oc
    .route({
      method: 'GET',
      path: '/info/tld/{zone}',
      tags: ['info/'],
      summary: 'Returns statistics for specific zone',
      successDescription: 'Success',
    })
    .input(
      v.object({
        zone: v.string(),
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
    .output(ZoneInfoSchema),
}
