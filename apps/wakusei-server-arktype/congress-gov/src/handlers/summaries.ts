import { os } from '@orpc/server'
import { type } from 'arktype'
import { SummariesSchema } from '../components'

export const getSummaries = os
  .route({
    method: 'GET',
    path: '/summaries',
    tags: ['summaries'],
    summary: 'Returns a list of summaries sorted by date of last update.',
    description: 'Returns a list of summaries sorted by date of last update.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': type('string'),
      'toDateTime?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(SummariesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSummariesCongress = os
  .route({
    method: 'GET',
    path: '/summaries/{congress}',
    tags: ['summaries'],
    summary: 'Returns a list of summaries filtered by congress, sorted by date of last update.',
    description: 'Returns a list of summaries filtered by congress, sorted by date of last update.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': type('string'),
      'toDateTime?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(SummariesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSummariesCongressBillType = os
  .route({
    method: 'GET',
    path: '/summaries/{congress}/{billType}',
    tags: ['summaries'],
    summary:
      'Returns a list of summaries filtered by congress and by bill type, sorted by date of last update.',
    description:
      'Returns a list of summaries filtered by congress and by bill type, sorted by date of last update.',
    successDescription: 'Successful operation',
  })
  .input(
    type({
      congress: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 119',
        ),
      billType: type("'hr' | 's' | 'hjres' | 'sjres' | 'hconres' | 'sconres' | 'hres' | 'sres'"),
      'format?': type("'xml' | 'json'"),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'fromDateTime?': type('string'),
      'toDateTime?': type('string'),
      'sort?': type('string'),
    }),
  )
  .output(SummariesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
