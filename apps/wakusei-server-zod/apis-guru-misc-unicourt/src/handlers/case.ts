import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AttorneysSchema,
  CaseDocumentsSchema,
  CaseSchema,
  DocketEntriesSchema,
  DocketEntryPrimaryDocumentsSchema,
  DocketEntrySecondaryDocumentsSchema,
  HearingsSchema,
  JudgesSchema,
  PartiesSchema,
  RelatedCasesSchema,
} from '../components'

export const getCaseCaseId = os
  .route({
    method: 'GET',
    path: '/case/{caseId}',
    tags: ['Case Docket API'],
    summary: 'Gets case information for a requested Case ID.',
    description: 'Retrieve the case with the specified caseId value.',
    successDescription: 'The request is recieved.',
  })
  .input(z.object({ caseId: z.string().length(18) }))
  .output(CaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseCaseIdAttorneys = os
  .route({
    method: 'GET',
    path: '/case/{caseId}/attorneys',
    tags: ['Case Docket API'],
    summary: 'Gets Attorneys for a requested Case ID.',
    description: 'Retrieve the attorneys in the case with the specified caseId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseId: z.string().length(18),
      isVisible: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(AttorneysSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseCaseIdDocketEntries = os
  .route({
    method: 'GET',
    path: '/case/{caseId}/docketEntries',
    tags: ['Case Docket API'],
    summary: 'Gets Docket Entries for a requested Case ID.',
    description: 'Retrieve the docket entries in the case with the specified caseId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseId: z.string().length(18),
      docketNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DocketEntriesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseCaseIdDocketEntriesPrimaryDocuments = os
  .route({
    method: 'GET',
    path: '/case/{caseId}/docketEntries/primaryDocuments',
    tags: ['Case Docket API'],
    summary: 'Gets Primary Documents of Docket Entries.',
    description: 'Retrieve the primary documents in the case with the specified caseId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseId: z
        .string()
        .length(18)
        .meta({ examples: ['CASEgued96d541f794'] }),
      docketNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      inLibrary: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DocketEntryPrimaryDocumentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseCaseIdDocketEntriesSecondaryDocuments = os
  .route({
    method: 'GET',
    path: '/case/{caseId}/docketEntries/secondaryDocuments',
    tags: ['Case Docket API'],
    summary: 'Gets Secondary Documents of Docket Entries.',
    description: 'Retrieve the secondary documents in the case with the specified caseId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseId: z.string().length(18),
      docketNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      inLibrary: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(DocketEntrySecondaryDocumentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseCaseIdDocuments = os
  .route({
    method: 'GET',
    path: '/case/{caseId}/documents',
    tags: ['Case Documents API'],
    summary: 'Gets Documents for a requested Case ID.',
    description: 'Gets Documents for a requested Case ID.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseId: z.string().length(18),
      inLibrary: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      firstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(CaseDocumentsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseCaseIdHearings = os
  .route({
    method: 'GET',
    path: '/case/{caseId}/hearings',
    tags: ['Case Docket API'],
    summary: 'Gets Hearings for a requested Case ID.',
    description: 'Gets Hearings for a requested Case ID.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseId: z.string().length(18),
      sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(HearingsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseCaseIdJudges = os
  .route({
    method: 'GET',
    path: '/case/{caseId}/judges',
    tags: ['Case Docket API'],
    summary: 'Gets Judges for a requested Case ID.',
    description: 'Retrieve the judges involved in the specified case.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseId: z.string().length(18),
      isVisible: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(JudgesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseCaseIdParties = os
  .route({
    method: 'GET',
    path: '/case/{caseId}/parties',
    tags: ['Case Docket API'],
    summary: 'Gets Parties for a requested Case ID.',
    description: 'Retrieve the parties involved in the case with the specified caseId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseId: z.string().length(18),
      isVisible: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool())
        .exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      partyRoleId: z
        .preprocess((val) => (val === '' ? undefined : val), z.string().length(18))
        .exactOptional(),
      partyRoleGroupId: z
        .preprocess((val) => (val === '' ? undefined : val), z.string().length(18))
        .exactOptional(),
      attorneyRepresentationTypeId: z
        .preprocess((val) => (val === '' ? undefined : val), z.string().length(18))
        .exactOptional(),
      partyClassificationType: z
        .preprocess(
          (val) => (val === '' ? undefined : val),
          z.enum(['INDIVIDUAL', 'COMPANY', 'OTHER']),
        )
        .exactOptional(),
    }),
  )
  .output(PartiesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCaseCaseIdRelatedCases = os
  .route({
    method: 'GET',
    path: '/case/{caseId}/relatedCases',
    tags: ['Case Docket API'],
    summary: 'Gets Related Cases for a requested Case ID.',
    description:
      'Retrieve cases that UniCourt has identified as related to the case with the specified caseId value.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      caseId: z.string().length(18),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(RelatedCasesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
