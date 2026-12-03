import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'description',
                  'displayName',
                  'lastModifiedDateTime',
                  'policyVersion',
                  'reconfirmationInDays',
                  'registrationEnforcement',
                  'authenticationMethodConfigurations',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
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
            z
              .array(z.enum(['*', 'authenticationMethodConfigurations']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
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
    .input(z.object({ 'authenticationMethodConfiguration-id': z.string() }))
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
    .input(z.object({ 'authenticationMethodConfiguration-id': z.string() }))
    .handler(async ({ input }) => { throw new Error('Not implemented') })
