import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  MicrosoftGraphAuthenticationMethodConfigurationSchema,
  MicrosoftGraphAuthenticationMethodsPolicySchema,
} from '../components'

export const getAuthenticationMethodsPolicy = os
  .route({
    method: 'GET',
    path: '/authenticationMethodsPolicy',
    tags: ['authenticationMethodsPolicy.authenticationMethodsPolicy'],
    summary: 'Get authenticationMethodsPolicy',
  })
  .input(
    type({
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'id' | 'description' | 'displayName' | 'lastModifiedDateTime' | 'policyVersion' | 'reconfirmationInDays' | 'registrationEnforcement' | 'authenticationMethodConfigurations'",
          )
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
          type("'*' | 'authenticationMethodConfigurations'")
            .array()
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthenticationMethodsPolicy = os
  .route({
    method: 'PATCH',
    path: '/authenticationMethodsPolicy',
    tags: ['authenticationMethodsPolicy.authenticationMethodsPolicy'],
    summary: 'Update authenticationMethodsPolicy',
  })
  .input(MicrosoftGraphAuthenticationMethodsPolicySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationMethodsPolicyAuthenticationMethodConfigurations = os
  .route({
    method: 'GET',
    path: '/authenticationMethodsPolicy/authenticationMethodConfigurations',
    tags: ['authenticationMethodsPolicy.authenticationMethodConfiguration'],
    summary: 'Get authenticationMethodConfigurations from authenticationMethodsPolicy',
    description:
      'Represents the settings for each authentication method. Automatically expanded on GET /policies/authenticationMethodsPolicy.',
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

export const postAuthenticationMethodsPolicyAuthenticationMethodConfigurations = os
  .route({
    method: 'POST',
    path: '/authenticationMethodsPolicy/authenticationMethodConfigurations',
    tags: ['authenticationMethodsPolicy.authenticationMethodConfiguration'],
    summary:
      'Create new navigation property to authenticationMethodConfigurations for authenticationMethodsPolicy',
    successStatus: 201,
  })
  .input(MicrosoftGraphAuthenticationMethodConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsCount = os
  .route({
    method: 'GET',
    path: '/authenticationMethodsPolicy/authenticationMethodConfigurations/$count',
    summary: 'Get the number of the resource',
  })
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os
    .route({
      method: 'GET',
      path: '/authenticationMethodsPolicy/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
      tags: ['authenticationMethodsPolicy.authenticationMethodConfiguration'],
      summary: 'Get authenticationMethodConfigurations from authenticationMethodsPolicy',
      description:
        'Represents the settings for each authentication method. Automatically expanded on GET /policies/authenticationMethodsPolicy.',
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

export const deleteAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os
    .route({
      method: 'DELETE',
      path: '/authenticationMethodsPolicy/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
      tags: ['authenticationMethodsPolicy.authenticationMethodConfiguration'],
      summary:
        'Delete navigation property authenticationMethodConfigurations for authenticationMethodsPolicy',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(type({ 'authenticationMethodConfiguration-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthenticationMethodsPolicyAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId =
  os
    .route({
      method: 'PATCH',
      path: '/authenticationMethodsPolicy/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
      tags: ['authenticationMethodsPolicy.authenticationMethodConfiguration'],
      summary:
        'Update the navigation property authenticationMethodConfigurations in authenticationMethodsPolicy',
    })
    .input(type({ 'authenticationMethodConfiguration-id': type('string') }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
