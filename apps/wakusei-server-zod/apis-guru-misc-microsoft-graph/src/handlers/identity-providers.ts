import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphIdentityProviderSchema } from '../components'

export const getIdentityProviders = os
  .route({
    method: 'GET',
    path: '/identityProviders',
    tags: ['identityProviders.identityProvider'],
    summary: 'List identityProviders (deprecated)',
    description: 'Retrieve all identityProviders in the directory.',
    deprecated: true,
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
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'clientId',
                  'clientId desc',
                  'clientSecret',
                  'clientSecret desc',
                  'name',
                  'name desc',
                  'type',
                  'type desc',
                ]),
              )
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
            z
              .array(z.enum(['id', 'clientId', 'clientSecret', 'name', 'type']))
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
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIdentityProviders = os
  .route({
    method: 'POST',
    path: '/identityProviders',
    tags: ['identityProviders.identityProvider'],
    summary: 'Add new entity to identityProviders',
    deprecated: true,
    successStatus: 201,
  })
  .input(MicrosoftGraphIdentityProviderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProvidersCount = os
  .route({
    method: 'GET',
    path: '/identityProviders/$count',
    summary: 'Get the number of the resource',
    deprecated: true,
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProvidersMicrosoftGraphAvailableProviderTypes = os
  .route({
    method: 'GET',
    path: '/identityProviders/microsoft.graph.availableProviderTypes()',
    tags: ['identityProviders.Functions'],
    summary: 'Invoke function availableProviderTypes',
    deprecated: true,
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIdentityProvidersIdentityProviderId = os
  .route({
    method: 'GET',
    path: '/identityProviders/{identityProvider-id}',
    tags: ['identityProviders.identityProvider'],
    summary: 'Get identityProvider (deprecated)',
    description: 'Retrieve the properties of an existing identityProvider.',
    deprecated: true,
  })
  .input(
    z.object({
      'identityProvider-id': z.string(),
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
              .array(z.enum(['id', 'clientId', 'clientSecret', 'name', 'type']))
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
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIdentityProvidersIdentityProviderId = os
  .route({
    method: 'DELETE',
    path: '/identityProviders/{identityProvider-id}',
    tags: ['identityProviders.identityProvider'],
    summary: 'Delete identityProvider (deprecated)',
    description: 'Delete an existing identityProvider.',
    deprecated: true,
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'identityProvider-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchIdentityProvidersIdentityProviderId = os
  .route({
    method: 'PATCH',
    path: '/identityProviders/{identityProvider-id}',
    tags: ['identityProviders.identityProvider'],
    summary: 'Update identityProvider (deprecated)',
    description: 'Update properties in an existing identityProvider.',
    deprecated: true,
  })
  .input(z.object({ 'identityProvider-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
