import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(KycRequestSchema))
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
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
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(KycRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
