import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphCertificateBasedAuthConfigurationSchema } from '../components'

export const getCertificateBasedAuthConfiguration = os
  .route({
    method: 'GET',
    path: '/certificateBasedAuthConfiguration',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Get entities from certificateBasedAuthConfiguration',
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
                z.enum(['id', 'id desc', 'certificateAuthorities', 'certificateAuthorities desc']),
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
              .array(z.enum(['id', 'certificateAuthorities']))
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
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId = os
  .route({
    method: 'GET',
    path: '/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Get entity from certificateBasedAuthConfiguration by key',
  })
  .input(
    z.object({
      'certificateBasedAuthConfiguration-id': z.string(),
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
              .array(z.enum(['id', 'certificateAuthorities']))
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

export const deleteCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId = os
  .route({
    method: 'DELETE',
    path: '/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Delete entity from certificateBasedAuthConfiguration',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'certificateBasedAuthConfiguration-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId = os
  .route({
    method: 'PATCH',
    path: '/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Update entity in certificateBasedAuthConfiguration',
  })
  .input(z.object({ 'certificateBasedAuthConfiguration-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
