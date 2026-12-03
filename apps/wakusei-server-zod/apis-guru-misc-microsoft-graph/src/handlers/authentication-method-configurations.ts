import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphAuthenticationMethodConfigurationSchema } from '../components'

export const getAuthenticationMethodConfigurations = os
  .route({
    method: 'GET',
    path: '/authenticationMethodConfigurations',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Get entities from authenticationMethodConfigurations',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'id desc', 'state', 'state desc']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['id', 'state'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId = os
  .route({
    method: 'GET',
    path: '/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Get entity from authenticationMethodConfigurations by key',
  })
  .input(
    z.object({
      'authenticationMethodConfiguration-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['id', 'state'])).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ 'authenticationMethodConfiguration-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchAuthenticationMethodConfigurationsAuthenticationMethodConfigurationId = os
  .route({
    method: 'PATCH',
    path: '/authenticationMethodConfigurations/{authenticationMethodConfiguration-id}',
    tags: ['authenticationMethodConfigurations.authenticationMethodConfiguration'],
    summary: 'Update entity in authenticationMethodConfigurations',
  })
  .input(z.object({ 'authenticationMethodConfiguration-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
