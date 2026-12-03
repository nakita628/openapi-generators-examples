import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'id',
              'description',
              'displayName',
              'lastModifiedDateTime',
              'policyVersion',
              'reconfirmationInDays',
              'registrationEnforcement',
              'authenticationMethodConfigurations',
            ]),
          ),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['*', 'authenticationMethodConfigurations'])),
          v.check((input) => new Set(input).size === input.length),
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
    v.object({
      $top: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $skip: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      $search: v.optional(v.string()),
      $filter: v.optional(v.string()),
      $count: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      $orderby: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'id desc', 'state', 'state desc'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $select: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['id', 'state'])),
          v.check((input) => new Set(input).size === input.length),
        ),
      ),
      $expand: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('*')),
          v.check((input) => new Set(input).size === input.length),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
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
      v.object({
        'authenticationMethodConfiguration-id': v.string(),
        $select: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['id', 'state'])),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        $expand: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('*')),
            v.check((input) => new Set(input).size === input.length),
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
    .input(v.object({ 'authenticationMethodConfiguration-id': v.string() }))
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
    .input(v.object({ 'authenticationMethodConfiguration-id': v.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
