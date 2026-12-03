import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .output(type(KycDocument2Schema).array())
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      'message?': type('string').describe('The rejection message.'),
      'type?': type(
        "'document-unreadable' | 'document-expired' | 'document-not-matching' | 'underage-person' | 'other'",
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
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(KycDocument2Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
