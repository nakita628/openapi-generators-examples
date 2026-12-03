import { os } from '@orpc/server'
import { type } from 'arktype'
import { SystemSettingsResponseSchema, VarzResponseSchema } from '../components'

export const getVarz = os
  .route({
    method: 'GET',
    path: '/varz',
    tags: ['Monitoring'],
    summary: 'Get System Variables',
    description: 'Get system variables and metrics',
    successDescription: 'System variables and metrics',
  })
  .input(
    type({
      'show?': type("'conn'"),
      'conn_limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'node_id?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(VarzResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVarzSetting = os
  .route({
    method: 'GET',
    path: '/varz/setting',
    tags: ['Monitoring'],
    summary: 'Get System Settings',
    description: 'Get system configuration settings',
    successDescription: 'System settings',
  })
  .output(SystemSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
