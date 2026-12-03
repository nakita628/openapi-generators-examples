import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
    }),
  )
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
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'isVisible?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'docketNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sortBy?': type("'latest to oldest' | 'oldest to latest'"),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      docketNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'inLibrary?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'afterFirstFetchDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
      ).or('null'),
      'libraryDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
      ).or('null'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      docketNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'inLibrary?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'afterFirstFetchDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
      ).or('null'),
      'libraryDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
      ).or('null'),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'inLibrary?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'afterFirstFetchDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
      ).or('null'),
      'libraryDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
      ).or('null'),
      'firstFetchDate?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).narrow((data, ctx) => [...data].length === 25 || ctx.mustBe('exactly 25 characters')),
      ).or('null'),
      'sortBy?': type("'latest to oldest' | 'oldest to latest'"),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'sortBy?': type("'latest to oldest' | 'oldest to latest'"),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'isVisible?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'isVisible?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'partyRoleId?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      ),
      'partyRoleGroupId?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      ),
      'attorneyRepresentationTypeId?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type('string').narrow(
          (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
        ),
      ),
      'partyClassificationType?': type('unknown')
        .pipe((data) => (data === '' ? undefined : data))
        .to("'INDIVIDUAL' | 'COMPANY' | 'OTHER'"),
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
    type({
      caseId: type('string').narrow(
        (data, ctx) => [...data].length === 18 || ctx.mustBe('exactly 18 characters'),
      ),
      'pageNumber?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(RelatedCasesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
