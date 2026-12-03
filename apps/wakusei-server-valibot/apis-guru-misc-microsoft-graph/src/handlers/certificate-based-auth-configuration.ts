import { os } from '@orpc/server'
import * as v from 'valibot'
import { MicrosoftGraphCertificateBasedAuthConfigurationSchema } from '../components'

export const getCertificateBasedAuthConfiguration = os
  .route({
    method: 'GET',
    path: '/certificateBasedAuthConfiguration',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Get entities from certificateBasedAuthConfiguration',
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
            v.picklist(['id', 'id desc', 'certificateAuthorities', 'certificateAuthorities desc']),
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
          v.array(v.picklist(['id', 'certificateAuthorities'])),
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

export const postCertificateBasedAuthConfiguration = os
  .route({
    method: 'POST',
    path: '/certificateBasedAuthConfiguration',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Add new entity to certificateBasedAuthConfiguration',
    successStatus: 201,
  })
  .input(MicrosoftGraphCertificateBasedAuthConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCertificateBasedAuthConfigurationCount = os
  .route({
    method: 'GET',
    path: '/certificateBasedAuthConfiguration/$count',
    summary: 'Get the number of the resource',
  })
  .input(v.object({ $search: v.optional(v.string()), $filter: v.optional(v.string()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId = os
  .route({
    method: 'GET',
    path: '/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Get entity from certificateBasedAuthConfiguration by key',
  })
  .input(
    v.object({
      'certificateBasedAuthConfiguration-id': v.string(),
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
          v.array(v.picklist(['id', 'certificateAuthorities'])),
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

export const deleteCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId = os
  .route({
    method: 'DELETE',
    path: '/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Delete entity from certificateBasedAuthConfiguration',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(v.object({ 'certificateBasedAuthConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId = os
  .route({
    method: 'PATCH',
    path: '/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Update entity in certificateBasedAuthConfiguration',
  })
  .input(v.object({ 'certificateBasedAuthConfiguration-id': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
