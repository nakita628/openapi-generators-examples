import { os } from '@orpc/server'
import { type } from 'arktype'
import { FormattedApiStackRegionSchema, GetStackRegions200ResponseSchema } from '../components'

export const getStackRegions = os
  .route({ method: 'GET', path: '/stack-regions', tags: ['stack-regions'] })
  .input(
    type({
      'countryCode?': type('string'),
      'direction?': type("'asc' | 'desc'"),
      'id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'idIn?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'labels?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'orderBy?': type("'id' | 'createdAt' | 'updatedAt' | 'sortOrder'"),
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider?': type("'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'"),
      'providerRegion?': type('string'),
      'slug?': type('string'),
      'slugIn?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .output(GetStackRegions200ResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStackRegionsClosest = os
  .route({ method: 'GET', path: '/stack-regions/closest', tags: ['stack-regions'] })
  .input(
    type({
      'orgId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'provider?': type("'aws' | 'gcp' | 'azure' | 'fedramp-palantir' | 'metal'"),
    }),
  )
  .output(FormattedApiStackRegionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
