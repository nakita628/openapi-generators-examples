import { os } from '@orpc/server'
import * as z from 'zod'
import { KycDocument2Schema } from '../components'

export const getKycDocuments = os
  .route({
    method: 'GET',
    path: '/kyc-documents',
    tags: ['KYC Documents'],
    summary: 'Retrieve a list of KYC documents',
    description: 'Retrieve a list of KYC documents.\n',
    successDescription: 'A list of KYC documents was retrieved successfully.',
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
  .output(z.array(KycDocument2Schema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKycDocuments = os
  .route({
    method: 'POST',
    path: '/kyc-documents',
    tags: ['KYC Documents'],
    summary: 'Create a KYC Document',
    description: 'Create a KYC Document.\n',
    successStatus: 201,
    successDescription: 'Kyc document was created.',
  })
  .input(KycDocument2Schema)
  .output(KycDocument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getKycDocumentsId = os
  .route({
    method: 'GET',
    path: '/kyc-documents/{id}',
    tags: ['KYC Documents'],
    summary: 'Retrieve a KYC Document',
    description: 'Retrieve a KYC document with specified identifier string.',
    successDescription: 'KYC document was retrieved successfully.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(KycDocument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putKycDocumentsId = os
  .route({
    method: 'PUT',
    path: '/kyc-documents/{id}',
    tags: ['KYC Documents'],
    summary: 'Create or update a KYC document with predefined ID',
    description: 'Create or update a KYC document with predefined identifier string.',
    successDescription: 'KYC document was updated.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(KycDocument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKycDocumentsIdAcceptance = os
  .route({
    method: 'POST',
    path: '/kyc-documents/{id}/acceptance',
    tags: ['KYC Documents'],
    summary: 'Accept a KYC document',
    description:
      'Marks that status of the document as `accepted`. Updates the review time and reviewer information. Intended to be used for manual overrides.\n',
    successStatus: 201,
    successDescription: 'KYC document acceptance was created.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(KycDocument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKycDocumentsIdMatches = os
  .route({
    method: 'POST',
    path: '/kyc-documents/{id}/matches',
    tags: ['KYC Documents'],
    summary: "Update a KYC document's documentMatches",
    description:
      "Updates a KYC document's documentMatches. Intended to be used for manual overrides.\n",
    successStatus: 204,
    successDescription: "KYC document's documentMatches were updated.",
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

export const postKycDocumentsIdRejection = os
  .route({
    method: 'POST',
    path: '/kyc-documents/{id}/rejection',
    tags: ['KYC Documents'],
    summary: 'Reject a KYC document',
    description:
      'Marks that status of the document as `rejected`. Updates the review time and reviewer information. Intended to be used for manual overrides.\n',
    successStatus: 201,
    successDescription: 'KYC document rejection was created.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      message: z
        .string()
        .meta({
          description: 'The rejection message.',
          examples: ['Provided document is unreadable'],
        })
        .exactOptional(),
      type: z
        .enum([
          'document-unreadable',
          'document-expired',
          'document-not-matching',
          'underage-person',
          'other',
        ])
        .exactOptional(),
    }),
  )
  .output(KycDocument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postKycDocumentsIdReview = os
  .route({
    method: 'POST',
    path: '/kyc-documents/{id}/review',
    tags: ['KYC Documents'],
    summary: 'Review a KYC document',
    description:
      'Mark the KYC document as reviewed. Updates the review time and reviewer. information.',
    successStatus: 201,
    successDescription: 'KYC document was reviewed.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(KycDocument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
