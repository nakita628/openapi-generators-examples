import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAppsHubList = os
  .route({
    method: 'GET',
    path: '/apps/hub/list',
    tags: ['app'],
    summary: 'list all hub apps',
    successDescription: 'hub apps list',
  })
  .output(
    type({
      'apps?': type(
        type({
          id: 'number',
          app_id: 'number',
          summary: 'string',
          apps: 'string[]',
          approved: 'boolean',
          votes: 'number',
        }),
      ).array(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsHubGetId = os
  .route({
    method: 'GET',
    path: '/apps/hub/get/{id}',
    tags: ['app'],
    summary: 'get hub app by id',
    successDescription: 'app',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ app: type({ summary: 'string', value: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAppsHubGetRawId = os
  .route({
    method: 'GET',
    path: '/apps/hub/get_raw/{id}',
    tags: ['app'],
    summary: 'get hub raw app by id',
    successDescription: 'raw app',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ app: type({ summary: 'string', value: 'unknown' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
