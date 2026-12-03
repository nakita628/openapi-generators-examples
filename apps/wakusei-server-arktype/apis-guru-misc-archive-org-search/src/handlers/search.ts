import { os } from '@orpc/server'
import { type } from 'arktype'
import { FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

export const getSearchV1Fields = os
  .route({
    method: 'GET',
    path: '/search/v1/fields',
    description: 'Fields that can be requested',
    successDescription: 'Fields that can be requested',
  })
  .input(type({ 'callback?': type('string') }))
  .output(type(FieldSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchV1Organic = os
  .route({
    method: 'GET',
    path: '/search/v1/organic',
    description: 'Return relevance-based results from search queries\n',
    successDescription: 'Organic Search API. Returns results in descending relevance order',
  })
  .input(
    type({
      'q?': type('string'),
      'field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 10 & number.integer <= 10000'),
      'total_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'callback?': type('string'),
    }),
  )
  .output(OrganicResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSearchV1Scrape = os
  .route({
    method: 'GET',
    path: '/search/v1/scrape',
    description: 'Scrape search results from Internet Archive, allowing a scrolling cursor\n',
    successDescription: 'Scaping API',
  })
  .input(
    type({
      'q?': type('string'),
      'field?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'sort?': type('string')
        .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters')),
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 10 & number.integer <= 10000'),
      'cursor?': type('string'),
      'total_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'callback?': type('string'),
    }),
  )
  .output(ScrapeResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
