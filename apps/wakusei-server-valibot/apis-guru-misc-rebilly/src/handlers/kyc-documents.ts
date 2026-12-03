import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(KycDocument2Schema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      message: v.optional(
        v.pipe(
          v.string(),
          v.description('The rejection message.'),
          v.metadata({ examples: ['Provided document is unreadable'] }),
        ),
      ),
      type: v.optional(
        v.picklist([
          'document-unreadable',
          'document-expired',
          'document-not-matching',
          'underage-person',
          'other',
        ]),
      ),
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .output(KycDocument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
