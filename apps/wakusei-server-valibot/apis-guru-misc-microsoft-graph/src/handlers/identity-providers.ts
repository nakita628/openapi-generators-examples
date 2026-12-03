import { os } from '@orpc/server'
import * as v from 'valibot'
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
          v.array(
            v.picklist([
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
          ),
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
          v.array(v.picklist(['id', 'clientId', 'clientSecret', 'name', 'type'])),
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
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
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
    v.object({
      'identityProvider-id': v.string(),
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
          v.array(v.picklist(['id', 'clientId', 'clientSecret', 'name', 'type'])),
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
  .input(v.object({ 'identityProvider-id': v.string() }))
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
  .input(v.object({ 'identityProvider-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
