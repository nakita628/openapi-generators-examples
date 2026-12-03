import { os } from '@orpc/server'
import { type } from 'arktype'
import { HolidaySchema, ProvinceSchema } from '../components'

export const getApiV1 = os
  .route({
    method: 'GET',
    path: '/api/v1',
    tags: ['info'],
    summary: 'root',
    description: 'Returns a welcome message.',
  })
  .output(
    type({
      '_links?': type({
        'holidays?': type({ 'href?': type('string').describe('Domain to get all holidays') }),
        'provinces?': type({ 'href?': type('string').describe('Domain to get all provinces') }),
        'self?': type({ 'href?': type('string').describe('Root domain') }),
        'spec?': type({ 'href?': 'string' }),
      }),
      'message?': type('string').describe('A welcome message'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Holidays = os
  .route({
    method: 'GET',
    path: '/api/v1/holidays',
    tags: ['holidays'],
    summary: 'Get all holidays',
    description:
      'Returns Canadian public holidays. Each holiday lists the regions that observe it.',
  })
  .input(
    type({
      'year?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2016 & number.integer <= 2029'),
      ),
      'federal?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to("'1' | '0' | 'true' | 'false'"),
      'optional?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to("'1' | '0' | 'true' | 'false'"),
    }),
  )
  .output(type({ 'holidays?': type(HolidaySchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1HolidaysHolidayId = os
  .route({
    method: 'GET',
    path: '/api/v1/holidays/{holidayId}',
    tags: ['holidays'],
    summary: 'Get a holiday by id',
    description:
      'Returns one Canadian statutory holiday by integer id. Returns a 404 response for invalid ids.',
  })
  .input(
    type({
      holidayId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 32'),
      'year?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2016 & number.integer <= 2029'),
      ),
      'optional?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to("'1' | '0' | 'true' | 'false'"),
    }),
  )
  .output(type({ 'holiday?': HolidaySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Provinces = os
  .route({
    method: 'GET',
    path: '/api/v1/provinces',
    tags: ['provinces'],
    summary: 'Get all provinces',
    description:
      'Returns provinces and territories in Canada. Each province or territory lists its associated holidays.',
  })
  .input(
    type({
      'year?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2016 & number.integer <= 2029'),
      ),
      'optional?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to("'1' | '0' | 'true' | 'false'"),
    }),
  )
  .output(type({ 'provinces?': type(ProvinceSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1ProvincesProvinceId = os
  .route({
    method: 'GET',
    path: '/api/v1/provinces/{provinceId}',
    tags: ['provinces'],
    summary: 'Get a province or territory by abbreviation',
    description:
      'Returns a Canadian province or territory with its associated holidays. Returns a 404 response for invalid abbreviations.',
  })
  .input(
    type({
      provinceId: type(
        "'AB' | 'BC' | 'MB' | 'NB' | 'NL' | 'NS' | 'NT' | 'NU' | 'ON' | 'PE' | 'QC' | 'SK' | 'YT'",
      ),
      'year?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 2016 & number.integer <= 2029'),
      ),
      'optional?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to("'1' | '0' | 'true' | 'false'"),
    }),
  )
  .output(type({ 'province?': ProvinceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiV1Spec = os
  .route({
    method: 'GET',
    path: '/api/v1/spec',
    tags: ['info'],
    summary: 'Get JSON schema',
    description: 'Gets the schema for the JSON API as a yaml file.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
