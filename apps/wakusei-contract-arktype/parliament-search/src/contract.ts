import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getDescription: oc.route({
    method: 'GET',
    path: '/description',
    tags: ['Description'],
    summary: 'OpenSearch description document',
    successDescription: 'Open Search Description',
  }),
  getQuery: oc
    .route({
      method: 'GET',
      path: '/query',
      tags: ['Query'],
      summary: 'Search results',
      successDescription: 'Search results',
    })
    .input(
      type({
        q: type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'subdomains?': type('string'),
        'inUrlPrefixes?': type('string'),
      }),
    ),
  getQueryExtension: oc
    .route({
      method: 'GET',
      path: '/query.{extension}',
      tags: ['Query'],
      summary: 'Search results',
      successDescription: 'Search results',
    })
    .input(
      type({
        extension: type("'atom' | 'rss' | 'html' | 'json'"),
        q: type('string'),
        'start?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'subdomains?': type('string'),
        'inUrlPrefixes?': type('string'),
      }),
    ),
}
