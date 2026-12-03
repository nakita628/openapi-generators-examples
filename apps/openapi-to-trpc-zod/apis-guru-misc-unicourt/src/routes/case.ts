import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const caseRouter = t.router({
  getCaseCaseId: t.procedure
    .input(z.object({ caseId: z.string().length(18) }))
    .output(CaseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdAttorneys: t.procedure
    .input(
      z.object({
        caseId: z.string().length(18),
        isVisible: z.boolean().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(AttorneysSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocketEntries: t.procedure
    .input(
      z.object({
        caseId: z.string().length(18),
        docketNumber: z.int().exactOptional(),
        sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(DocketEntriesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocketEntriesPrimaryDocuments: t.procedure
    .input(
      z.object({
        caseId: z
          .string()
          .length(18)
          .meta({ examples: ['CASEgued96d541f794'] }),
        docketNumber: z.int(),
        inLibrary: z.boolean().exactOptional(),
        afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(DocketEntryPrimaryDocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocketEntriesSecondaryDocuments: t.procedure
    .input(
      z.object({
        caseId: z.string().length(18),
        docketNumber: z.int(),
        inLibrary: z.boolean().exactOptional(),
        afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(DocketEntrySecondaryDocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdDocuments: t.procedure
    .input(
      z.object({
        caseId: z.string().length(18),
        inLibrary: z.boolean().exactOptional(),
        afterFirstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        libraryDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        firstFetchDate: z.iso.datetime({ offset: true }).length(25).nullable().exactOptional(),
        sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(CaseDocumentsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdHearings: t.procedure
    .input(
      z.object({
        caseId: z.string().length(18),
        sortBy: z.enum(['latest to oldest', 'oldest to latest']).exactOptional(),
        pageNumber: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
      }),
    )
    .output(HearingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdJudges: t.procedure
    .input(
      z.object({
        caseId: z.string().length(18),
        isVisible: z.boolean().exactOptional(),
        pageNumber: z.int().exactOptional(),
      }),
    )
    .output(JudgesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdParties: t.procedure
    .input(
      z.object({
        caseId: z.string().length(18),
        isVisible: z.boolean().exactOptional(),
        pageNumber: z.int().exactOptional(),
        partyRoleId: z.string().length(18).exactOptional(),
        partyRoleGroupId: z.string().length(18).exactOptional(),
        attorneyRepresentationTypeId: z.string().length(18).exactOptional(),
        partyClassificationType: z.enum(['INDIVIDUAL', 'COMPANY', 'OTHER']).exactOptional(),
      }),
    )
    .output(PartiesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCaseCaseIdRelatedCases: t.procedure
    .input(z.object({ caseId: z.string().length(18), pageNumber: z.int().exactOptional() }))
    .output(RelatedCasesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
