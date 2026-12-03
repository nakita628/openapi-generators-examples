import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AmendmentDetailSchema,
  AmendmentSearchItemSearchResultSchema,
  BillPublicationListSchema,
  BillSchema,
  BillSortOrderSchema,
  BillStageDetailsSchema,
  BillStagePublicationListSchema,
  BillStageSittingSearchResultSchema,
  BillSummarySearchResultSchema,
  BillTypeCategorySchema,
  BillTypeSearchResultSchema,
  DecisionSchema,
  HouseSchema,
  NewsArticlesSummarySearchResultSchema,
  OriginatingHouseSchema,
  PublicationDocumentSchema,
  PublicationTypeSearchResultSchema,
  StageReferenceSearchResultSchema,
  StageSummarySearchResultSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1BillTypes: t.procedure
    .input(
      z.object({
        Category: BillTypeCategorySchema.exactOptional(),
        Skip: z.int32().exactOptional(),
        Take: z.int32().exactOptional(),
      }),
    )
    .output(BillTypeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Bills: t.procedure
    .input(
      z.object({
        SearchTerm: z.string().exactOptional(),
        Session: z.int32().exactOptional(),
        CurrentHouse: HouseSchema.exactOptional(),
        OriginatingHouse: OriginatingHouseSchema.exactOptional(),
        MemberId: z.int32().exactOptional(),
        DepartmentId: z.int32().exactOptional(),
        BillStage: z.array(z.int32()).exactOptional(),
        BillStagesExcluded: z.array(z.int32()).exactOptional(),
        IsDefeated: z.boolean().exactOptional(),
        IsWithdrawn: z.boolean().exactOptional(),
        BillType: z.array(z.int32()).exactOptional(),
        SortOrder: BillSortOrderSchema.exactOptional(),
        BillIds: z.array(z.int32()).exactOptional(),
        Skip: z.int32().exactOptional(),
        Take: z.int32().exactOptional(),
      }),
    )
    .output(BillSummarySearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillId: t.procedure
    .input(z.object({ billId: z.int32() }))
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdNewsArticles: t.procedure
    .input(
      z.object({
        billId: z.int32(),
        Skip: z.int32().exactOptional(),
        Take: z.int32().exactOptional(),
      }),
    )
    .output(NewsArticlesSummarySearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdPublications: t.procedure
    .input(z.object({ billId: z.int32() }))
    .output(BillPublicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStages: t.procedure
    .input(
      z.object({
        billId: z.int32(),
        Skip: z.int32().exactOptional(),
        Take: z.int32().exactOptional(),
      }),
    )
    .output(StageSummarySearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesBillStageId: t.procedure
    .input(z.object({ billId: z.int32(), billStageId: z.int32() }))
    .output(BillStageDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesBillStageIdAmendments: t.procedure
    .input(
      z.object({
        billId: z.int32(),
        billStageId: z.int32(),
        SearchTerm: z.string().exactOptional(),
        Decision: DecisionSchema.exactOptional(),
        MemberId: z.int32().exactOptional(),
        Skip: z.int32().exactOptional(),
        Take: z.int32().exactOptional(),
      }),
    )
    .output(AmendmentSearchItemSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentId: t.procedure
    .input(z.object({ billId: z.int32(), billStageId: z.int32(), amendmentId: z.int32() }))
    .output(AmendmentDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesStageIdPublications: t.procedure
    .input(z.object({ billId: z.int32(), stageId: z.int32() }))
    .output(BillStagePublicationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicationTypes: t.procedure
    .input(z.object({ Skip: z.int32().exactOptional(), Take: z.int32().exactOptional() }))
    .output(PublicationTypeSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicationsPublicationIdDocumentsDocumentId: t.procedure
    .input(z.object({ publicationId: z.int32(), documentId: z.int32() }))
    .output(PublicationDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicationsPublicationIdDocumentsDocumentIdDownload: t.procedure
    .input(z.object({ publicationId: z.int32(), documentId: z.int32() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RssBillsIdRss: t.procedure.input(z.object({ id: z.int32() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1RssAllbillsRss: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1RssPrivatebillsRss: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1RssPublicbillsRss: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiV1Sittings: t.procedure
    .input(
      z.object({
        House: HouseSchema.exactOptional(),
        DateFrom: z.iso.datetime({ offset: true }).exactOptional(),
        DateTo: z.iso.datetime({ offset: true }).exactOptional(),
        Skip: z.int32().exactOptional(),
        Take: z.int32().exactOptional(),
      }),
    )
    .output(BillStageSittingSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Stages: t.procedure
    .input(z.object({ Skip: z.int32().exactOptional(), Take: z.int32().exactOptional() }))
    .output(StageReferenceSearchResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
