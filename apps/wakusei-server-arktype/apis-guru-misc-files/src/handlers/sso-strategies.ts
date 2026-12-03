import { os } from '@orpc/server'
import { type } from 'arktype'
import { SsoStrategyEntitySchema } from '../components'

export const getSsoStrategies = os
  .route({
    method: 'GET',
    path: '/sso_strategies',
    tags: ['sso_strategies'],
    summary: 'List Sso Strategies',
    description: 'List Sso Strategies',
    successDescription: 'A list of SsoStrategies objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(type(SsoStrategyEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSsoStrategiesId = os
  .route({
    method: 'GET',
    path: '/sso_strategies/{id}',
    tags: ['sso_strategies'],
    summary: 'Show Sso Strategy',
    description: 'Show Sso Strategy',
    successDescription: 'The SsoStrategies object.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .output(SsoStrategyEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSsoStrategiesIdSync = os
  .route({
    method: 'POST',
    path: '/sso_strategies/{id}/sync',
    tags: ['sso_strategies'],
    summary: 'Synchronize provisioning data with the SSO remote server.',
    description: 'Synchronize provisioning data with the SSO remote server.',
    successStatus: 204,
    successDescription: 'No body.',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
