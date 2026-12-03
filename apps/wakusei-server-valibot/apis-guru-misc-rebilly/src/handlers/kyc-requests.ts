import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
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
      filter: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(KycRequestSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(KycRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
