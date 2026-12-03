import { os } from '@orpc/server'
import * as z from 'zod'
import { PCLCaseSchema, PCLPartySchema } from '../components'

export const getPacerCaseLocatorCaseSearchAllCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/caseSearch/allCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Case Search API for All Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .nullable(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLCaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorCaseSearchAppealCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/caseSearch/appealCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Case Search API for Appeal Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int(),
            )
            .nullable(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      natureOfSuitsArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
    }),
  )
  .output(PCLCaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorCaseSearchBankruptcyCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/caseSearch/bankruptcyCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for Bankruptcy Courts.',
    description: 'PACER Case Locator Case Search API for Bankruptcy Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      federalBankruptcyChapterArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseDischargedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseDischargedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseDismissedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseDismissedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLCaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorCaseSearchCivilCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/caseSearch/civilCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Case Search API for Civil Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      natureOfSuitsArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLCaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorCaseSearchCriminalCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/caseSearch/criminalCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Case Search API for Criminal Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLCaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorCaseSearchMultiDistrictCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/caseSearch/multiDistrictCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Case Search API for MultiDistrict Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      jpmlNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLCaseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorPartySearchAllCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/partySearch/allCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Search API for All Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      lastName: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      firstName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      middleName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['Doe'] })
        .exactOptional(),
      generation: z
        .string()
        .max(5)
        .nullable()
        .meta({ examples: ['III'] })
        .exactOptional(),
      partyType: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['ptf'] })
        .exactOptional(),
      partyExactNameMatch: z.stringbool().exactOptional(),
      partyRoleArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          ),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseYearFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYearTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLPartySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorPartySearchAppealCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/partySearch/appealCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Party Search API for Appeal Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      lastName: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      firstName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      middleName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['Doe'] })
        .exactOptional(),
      generation: z
        .string()
        .max(5)
        .nullable()
        .meta({ examples: ['III'] })
        .exactOptional(),
      partyType: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['ptf'] })
        .exactOptional(),
      partyExactNameMatch: z.stringbool().exactOptional(),
      partyRoleArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          ),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseYearFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYearTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLPartySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorPartySearchBankruptcyCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/partySearch/bankruptcyCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Party Search API for Bankruptcy Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      lastName: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      firstName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      middleName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['Doe'] })
        .exactOptional(),
      generation: z
        .string()
        .max(5)
        .nullable()
        .meta({ examples: ['III'] })
        .exactOptional(),
      partyType: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['ptf'] })
        .exactOptional(),
      partyExactNameMatch: z.stringbool().exactOptional(),
      partyRoleArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          ),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseYearFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYearTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      ssnOrEin: z.string().max(9).nullable().exactOptional(),
      fourDigitSsn: z.string().max(4).nullable().exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseDischargedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseDischargedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseDismissedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseDismissedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLPartySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorPartySearchCivilCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/partySearch/civilCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Party Search API for Civil Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      lastName: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      firstName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      middleName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['Doe'] })
        .exactOptional(),
      generation: z
        .string()
        .max(5)
        .nullable()
        .meta({ examples: ['III'] })
        .exactOptional(),
      partyType: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['ptf'] })
        .exactOptional(),
      partyExactNameMatch: z.stringbool().exactOptional(),
      partyRoleArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          ),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseYearFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYearTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLPartySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorPartySearchCriminalCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/partySearch/criminalCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Party Search API for Criminal Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      lastName: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      firstName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      middleName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['Doe'] })
        .exactOptional(),
      generation: z
        .string()
        .max(5)
        .nullable()
        .meta({ examples: ['III'] })
        .exactOptional(),
      partyType: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['ptf'] })
        .exactOptional(),
      partyExactNameMatch: z.stringbool().exactOptional(),
      partyRoleArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          ),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseYearFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYearTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLPartySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPacerCaseLocatorPartySearchMultiDistrictCourts = os
  .route({
    method: 'GET',
    path: '/pacerCaseLocator/partySearch/multiDistrictCourts',
    tags: ['PACER API'],
    summary: 'PACER Case Locator Search API for All Courts.',
    description: 'PACER Case Locator Party Search API for MultiDistrict Courts.',
    successDescription: 'The request is recieved.',
  })
  .input(
    z.object({
      pacerUserId: z
        .string()
        .min(6)
        .max(20)
        .meta({ examples: ['johndoe'] }),
      pacerClientCode: z
        .string()
        .min(1)
        .max(32)
        .meta({ examples: ['john'] }),
      caseNumber: z
        .string()
        .min(3)
        .max(50)
        .nullable()
        .meta({ examples: ['12-1234'] })
        .exactOptional(),
      jpmlNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      pacerCaseId: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      lastName: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      firstName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['John'] })
        .exactOptional(),
      middleName: z
        .string()
        .max(100)
        .nullable()
        .meta({ examples: ['Doe'] })
        .exactOptional(),
      generation: z
        .string()
        .max(5)
        .nullable()
        .meta({ examples: ['III'] })
        .exactOptional(),
      partyType: z
        .string()
        .max(50)
        .nullable()
        .meta({ examples: ['ptf'] })
        .exactOptional(),
      partyExactNameMatch: z.stringbool().exactOptional(),
      partyRoleArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          ),
        )
        .exactOptional(),
      caseTitle: z.string().max(255).nullable().exactOptional(),
      caseOffice: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseSequenceNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseTypeArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      courtRegionIdArray: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string().max(255).nullable()),
        )
        .exactOptional(),
      caseYearFrom: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseYearTo: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      caseTerminatedStartDate: z.iso
        .datetime({ offset: true })
        .length(25)
        .nullable()
        .exactOptional(),
      caseTerminatedEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
      sortParameterQuery: z
        .string()
        .min(5)
        .max(100)
        .nullable()
        .default('sort=caseYear,DESC')
        .exactOptional(),
      caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
      pageNumber: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(PCLPartySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
