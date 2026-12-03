import { os } from '@orpc/server'
import { type } from 'arktype'

export const getAppIdLogs = os
  .route({
    method: 'GET',
    path: '/app/{id}/logs',
    tags: ['Manage Apps'],
    summary: "Get an App's Logs",
    description: "Use this endpoint to get a specific app's logs for your workspace.",
  })
  .input(
    type({
      id: type('string'),
      'method?': type('string'),
      'logLevel?': type('string'),
      'startDate?': type('string'),
      'endDate?': type('string'),
      'offset?': type('string').pipe((data, ctx) => {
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
      'sort?': type('string'),
    }),
  )
  .output(
    type({
      'offset?': 'number.integer',
      'logs?': type(
        type({
          '_id?': 'string',
          'appId?': 'string',
          'method?': 'string',
          'entries?': type(
            type({
              'caller?': 'string',
              'severity?': 'string',
              'method?': 'string',
              'timestamp?': 'string',
              'args?': 'string[]',
            }),
          ).array(),
          'startTime?': 'string',
          'endTime?': 'string',
          'totalTime?': 'number.integer',
          '_createdAt?': 'string',
          'instanceId?': 'string',
          '_updatedAt?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
