import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphAuthenticationMethodConfigurationSchema } from '../components'

export const getAuthenticationMethodConfigurations = os
  .route({
    method: 'GET',
    path: '/authenticationMethodConfigurations',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Get entities from authenticationMethodConfigurations',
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId = os
  .route({
    method: 'GET',
    path: '/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Get entity from authenticationMethodConfigurations by key',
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

export const deleteAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId = os
  .route({
    method: 'DELETE',
    path: '/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Delete entity from authenticationMethodConfigurations',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'authenticationMethodConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId = os
  .route({
    method: 'PATCH',
    path: '/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Update entity in authenticationMethodConfigurations',
  })
  .input(v.object({ 'authenticationMethodConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
