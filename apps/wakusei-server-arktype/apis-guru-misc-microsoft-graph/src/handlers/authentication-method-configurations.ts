import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphAuthenticationMethodConfigurationSchema } from '../components'

export const getAuthenticationMethodConfigurations = os
  .route({
    method: 'GET',
    path: '/authenticationMethodConfigurations',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Get entities from authenticationMethodConfigurations',
  })
  .input(
    type({
      '$top?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$skip?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      '$search?': type('string'),
      '$filter?': type('string'),
      '$count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      '$orderby?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'id desc' | 'state' | 'state desc'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'state'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAuthenticationMethodConfigurations = os
  .route({
    method: 'POST',
    path: '/authenticationMethodConfigurations',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Add new entity to authenticationMethodConfigurations',
    successStatus: 201,
  })
  .input(MicrosoftGraphAuthenticationMethodConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationMethodConfigurationsCount = os
  .route({
    method: 'GET',
    path: '/authenticationMethodConfigurations/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId = os
  .route({
    method: 'GET',
    path: '/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Get entity from authenticationMethodConfigurations by key',
  })
  .input(
    type({
      'authenticationMethodConfiguration-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'state'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
      '$expand?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'*'[]").narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId = os
  .route({
    method: 'DELETE',
    path: '/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Delete entity from authenticationMethodConfigurations',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'authenticationMethodConfiguration-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId = os
  .route({
    method: 'PATCH',
    path: '/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Update entity in authenticationMethodConfigurations',
  })
  .input(type({ 'authenticationMethodConfiguration-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
