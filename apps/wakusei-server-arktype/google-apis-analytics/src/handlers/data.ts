import { os } from '@orpc/server'
import { type } from 'arktype'
import { GaDataSchema, McfDataSchema, RealtimeDataSchema } from '../components'

export const getDataGa = os
  .route({
    method: 'GET',
    path: '/data/ga',
    tags: ['data'],
    description: 'Returns Analytics data for a view (profile).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      ids: type('string'),
      'start-date': type('string'),
      'end-date': type('string'),
      metrics: type('string'),
      'dimensions?': type('string'),
      'filters?': type('string'),
      'include-empty-rows?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'output?': type("'dataTable' | 'json'"),
      'samplingLevel?': type("'DEFAULT' | 'FASTER' | 'HIGHER_PRECISION'"),
      'segment?': type('string'),
      'sort?': type('string'),
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(GaDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataMcf = os
  .route({
    method: 'GET',
    path: '/data/mcf',
    tags: ['data'],
    description: 'Returns Analytics Multi-Channel Funnels data for a view (profile).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      ids: type('string'),
      'start-date': type('string'),
      'end-date': type('string'),
      metrics: type('string'),
      'dimensions?': type('string'),
      'filters?': type('string'),
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'samplingLevel?': type("'DEFAULT' | 'FASTER' | 'HIGHER_PRECISION'"),
      'sort?': type('string'),
      'start-index?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    }),
  )
  .output(McfDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDataRealtime = os
  .route({
    method: 'GET',
    path: '/data/realtime',
    tags: ['data'],
    description: 'Returns real time data for a view (profile).',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'alt?': type("'json'"),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'userIp?': type('string'),
      ids: type('string'),
      metrics: type('string'),
      'dimensions?': type('string'),
      'filters?': type('string'),
      'max-results?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': type('string'),
    }),
  )
  .output(RealtimeDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
