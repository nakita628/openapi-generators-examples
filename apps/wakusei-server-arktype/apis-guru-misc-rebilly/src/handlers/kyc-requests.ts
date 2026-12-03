import { os } from '@orpc/server'
import { type } from 'arktype'
import { KycRequestSchema } from '../components'

export const getKycRequests = os
  .route({
    method: 'GET',
    path: '/kyc-requests',
    tags: ['KYC Documents'],
    summary: 'Retrieve a list of KYC requests',
    description: 'Retrieve a list of KYC requests.\n',
    successDescription: 'A list of KYC requests was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(KycRequestSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKycRequests = os
  .route({
    method: 'POST',
    path: '/kyc-requests',
    tags: ['KYC Documents'],
    summary: 'Create a KYC Request',
    description: 'Create a KYC Request.\n',
    successStatus: 201,
    successDescription: 'Kyc request was created.',
  })
  .input(KycRequestSchema)
  .output(KycRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKycRequestsId = os
  .route({
    method: 'GET',
    path: '/kyc-requests/{id}',
    tags: ['KYC Documents'],
    summary: 'Retrieve a KYC request',
    description: 'Retrieve a KYC request with specified identifier string.',
    successDescription: 'KYC request was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(KycRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteKycRequestsId = os
  .route({
    method: 'DELETE',
    path: '/kyc-requests/{id}',
    tags: ['KYC Documents'],
    summary: 'Delete the KYC request',
    description: 'Delete the KYC request with the predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'The KYC request was deleted.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchKycRequestsId = os
  .route({
    method: 'PATCH',
    path: '/kyc-requests/{id}',
    tags: ['KYC Documents'],
    summary: 'Update a KYC request',
    description: 'Update a KYC request.',
    successDescription: 'KYC request was updated.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(KycRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
