import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ caseId: v.pipe(v.string(), v.codePoints(18)) }))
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
    v.object({
      caseId: v.pipe(v.string(), v.codePoints(18)),
      isVisible: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      caseId: v.pipe(v.string(), v.codePoints(18)),
      docketNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sortBy: v.optional(v.picklist(['latest to oldest', 'oldest to latest'])),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      caseId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['CASEgued96d541f794'] }),
      ),
      docketNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      inLibrary: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      afterFirstFetchDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
        ),
      ),
      libraryDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
        ),
      ),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      caseId: v.pipe(v.string(), v.codePoints(18)),
      docketNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      inLibrary: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      afterFirstFetchDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
        ),
      ),
      libraryDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
        ),
      ),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      caseId: v.pipe(v.string(), v.codePoints(18)),
      inLibrary: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      afterFirstFetchDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
        ),
      ),
      libraryDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
        ),
      ),
      firstFetchDate: v.optional(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            v.codePoints(25),
          ),
        ),
      ),
      sortBy: v.optional(v.picklist(['latest to oldest', 'oldest to latest'])),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      caseId: v.pipe(v.string(), v.codePoints(18)),
      sortBy: v.optional(v.picklist(['latest to oldest', 'oldest to latest'])),
      pageNumber: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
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
    v.object({
      caseId: v.pipe(v.string(), v.codePoints(18)),
      isVisible: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      caseId: v.pipe(v.string(), v.codePoints(18)),
      isVisible: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      partyRoleId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.codePoints(18),
        ),
      ),
      partyRoleGroupId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.codePoints(18),
        ),
      ),
      attorneyRepresentationTypeId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.string(),
          v.codePoints(18),
        ),
      ),
      partyClassificationType: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.picklist(['INDIVIDUAL', 'COMPANY', 'OTHER']),
        ),
      ),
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
    v.object({
      caseId: v.pipe(v.string(), v.codePoints(18)),
      pageNumber: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(RelatedCasesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
