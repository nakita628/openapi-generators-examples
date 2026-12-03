import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { PCLCaseSchema, PCLPartySchema } from '../components'

const t = initTRPC.create()

export const pacerCaseLocatorRouter = t.router({
  getPacerCaseLocatorCaseSearchAllCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().nullable().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchAppealCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().nullable().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        natureOfSuitsArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchBankruptcyCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        federalBankruptcyChapterArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDischargedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDischargedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDismissedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDismissedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchCivilCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        natureOfSuitsArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchCriminalCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorCaseSearchMultiDistrictCourts: t.procedure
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
        jpmlNumber: z.int().exactOptional(),
        pacerCaseId: z.int().exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLCaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchAllCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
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
        partyExactNameMatch: z.boolean().exactOptional(),
        partyRoleArray: z
          .array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseYearFrom: z.int().exactOptional(),
        caseYearTo: z.int().exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchAppealCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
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
        partyExactNameMatch: z.boolean().exactOptional(),
        partyRoleArray: z
          .array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseYearFrom: z.int().exactOptional(),
        caseYearTo: z.int().exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchBankruptcyCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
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
        partyExactNameMatch: z.boolean().exactOptional(),
        partyRoleArray: z
          .array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseYearFrom: z.int().exactOptional(),
        caseYearTo: z.int().exactOptional(),
        ssnOrEin: z.string().max(9).nullable().exactOptional(),
        fourDigitSsn: z.string().max(4).nullable().exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDischargedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDischargedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDismissedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseDismissedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchCivilCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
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
        partyExactNameMatch: z.boolean().exactOptional(),
        partyRoleArray: z
          .array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseYearFrom: z.int().exactOptional(),
        caseYearTo: z.int().exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchCriminalCourts: t.procedure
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
        pacerCaseId: z.int().exactOptional(),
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
        partyExactNameMatch: z.boolean().exactOptional(),
        partyRoleArray: z
          .array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseYearFrom: z.int().exactOptional(),
        caseYearTo: z.int().exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPacerCaseLocatorPartySearchMultiDistrictCourts: t.procedure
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
        jpmlNumber: z.int().exactOptional(),
        pacerCaseId: z.int().exactOptional(),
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
        partyExactNameMatch: z.boolean().exactOptional(),
        partyRoleArray: z
          .array(
            z
              .string()
              .max(50)
              .nullable()
              .meta({ examples: ['plantiff'] }),
          )
          .exactOptional(),
        caseTitle: z.string().max(255).nullable().exactOptional(),
        caseOffice: z.int().exactOptional(),
        caseSequenceNumber: z.int().exactOptional(),
        caseYear: z.int().exactOptional(),
        caseTypeArray: z.array(z.string().max(255).nullable()).exactOptional(),
        courtRegionIdArray: z.array(z.string().max(255).nullable()).exactOptional(),
        caseYearFrom: z.int().exactOptional(),
        caseYearTo: z.int().exactOptional(),
        caseFiledStartDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseFiledEndDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        caseTerminatedStartDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        caseTerminatedEndDate: z.iso
          .datetime({ offset: true })
          .length(25)
          .nullable()
          .exactOptional(),
        sortParameterQuery: z
          .string()
          .min(5)
          .max(100)
          .nullable()
          .default('sort=caseYear,DESC')
          .exactOptional(),
        caseStatus: z.enum(['open', 'closed']).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(PCLPartySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
