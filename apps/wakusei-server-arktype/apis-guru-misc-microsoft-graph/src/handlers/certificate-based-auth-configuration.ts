import { os } from '@orpc/server'
import { type } from 'arktype'
import { MicrosoftGraphCertificateBasedAuthConfigurationSchema } from '../components'

export const getCertificateBasedAuthConfiguration = os
  .route({
    method: 'GET',
    path: '/certificateBasedAuthConfiguration',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Get entities from certificateBasedAuthConfiguration',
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
          type("'id' | 'id desc' | 'certificateAuthorities' | 'certificateAuthorities desc'")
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
          type("'id' | 'certificateAuthorities'")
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
  .input(type({ '$search?': type('string'), '$filter?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId = os
  .route({
    method: 'GET',
    path: '/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Get entity from certificateBasedAuthConfiguration by key',
  })
  .input(
    type({
      'certificateBasedAuthConfiguration-id': type('string'),
      '$select?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'id' | 'certificateAuthorities'")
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

export const deleteCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId = os
  .route({
    method: 'DELETE',
    path: '/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Delete entity from certificateBasedAuthConfiguration',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(type({ 'certificateBasedAuthConfiguration-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCertificateBasedAuthConfigurationCertificateBasedAuthConfigurationId = os
  .route({
    method: 'PATCH',
    path: '/certificateBasedAuthConfiguration/{certificateBasedAuthConfiguration-id}',
    tags: ['certificateBasedAuthConfiguration.certificateBasedAuthConfiguration'],
    summary: 'Update entity in certificateBasedAuthConfiguration',
  })
  .input(type({ 'certificateBasedAuthConfiguration-id': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
