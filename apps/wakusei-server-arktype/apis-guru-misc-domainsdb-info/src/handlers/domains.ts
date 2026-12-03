import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'api_key?': type('string'),
      'date?': type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'domain?': type('string'),
      'zone?': type('string'),
      'country?': type('string'),
      'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'A?': type('string'),
      'NS?': type('string'),
      'CNAME?': type('string'),
      'MX?': type('string'),
      'TXT?': type('string'),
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
    type({
      zone_id: type('string'),
      'api_key?': type('string'),
      'date?': type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'domain?': type('string'),
      'country?': type('string'),
      'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'A?': type('string'),
      'NS?': type('string'),
      'CNAME?': type('string'),
      'MX?': type('string'),
      'TXT?': type('string'),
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
  .input(type({ zone_id: type('string'), 'api_key?': type('string'), 'date?': type('string') }))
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
    type({
      zone_id: type('string'),
      'api_key?': type('string'),
      'date?': type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'domain?': type('string'),
      'country?': type('string'),
      'isDead?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'A?': type('string'),
      'NS?': type('string'),
      'CNAME?': type('string'),
      'MX?': type('string'),
      'TXT?': type('string'),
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
    type({
      'api_key?': type('string'),
      'date?': type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ 'api_key?': type('string'), 'date?': type('string') }))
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
    type({
      'api_key?': type('string'),
      'date?': type('string'),
      'page?': type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ 'api_key?': type('string'), 'date?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDomainsUpdatesList = os
  .route({
    method: 'GET',
    path: '/domains/updates/list',
    tags: ['domains/'],
    summary: 'List of updates',
    successDescription: 'Success',
  })
  .input(type({ 'api_key?': type('string') }))
  .output(UpdateModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
