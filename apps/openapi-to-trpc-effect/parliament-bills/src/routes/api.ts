import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Category: Schema.optionalKey(BillTypeCategorySchema),
          Skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillTypeSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Bills: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SearchTerm: Schema.optionalKey(Schema.String),
          Session: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          CurrentHouse: Schema.optionalKey(HouseSchema),
          OriginatingHouse: Schema.optionalKey(OriginatingHouseSchema),
          MemberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          DepartmentId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          BillStage: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          BillStagesExcluded: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt32())),
          ),
          IsDefeated: Schema.optionalKey(Schema.Boolean),
          IsWithdrawn: Schema.optionalKey(Schema.Boolean),
          BillType: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          SortOrder: Schema.optionalKey(BillSortOrderSchema),
          BillIds: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt32()))),
          Skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillSummarySearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ billId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(BillSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdNewsArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billId: Schema.Number.check(Schema.isInt32()),
          Skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NewsArticlesSummarySearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ billId: Schema.Number.check(Schema.isInt32()) })),
    )
    .output(Schema.toStandardSchemaV1(BillPublicationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billId: Schema.Number.check(Schema.isInt32()),
          Skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StageSummarySearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesBillStageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billId: Schema.Number.check(Schema.isInt32()),
          billStageId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillStageDetailsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesBillStageIdAmendments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billId: Schema.Number.check(Schema.isInt32()),
          billStageId: Schema.Number.check(Schema.isInt32()),
          SearchTerm: Schema.optionalKey(Schema.String),
          Decision: Schema.optionalKey(DecisionSchema),
          MemberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AmendmentSearchItemSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesBillStageIdAmendmentsAmendmentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billId: Schema.Number.check(Schema.isInt32()),
          billStageId: Schema.Number.check(Schema.isInt32()),
          amendmentId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AmendmentDetailSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1BillsBillIdStagesStageIdPublications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          billId: Schema.Number.check(Schema.isInt32()),
          stageId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillStagePublicationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicationTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicationTypeSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicationsPublicationIdDocumentsDocumentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publicationId: Schema.Number.check(Schema.isInt32()),
          documentId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PublicationDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1PublicationsPublicationIdDocumentsDocumentIdDownload: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publicationId: Schema.Number.check(Schema.isInt32()),
          documentId: Schema.Number.check(Schema.isInt32()),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1RssBillsIdRss: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.Number.check(Schema.isInt32()) })))
    .query(() => {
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          House: Schema.optionalKey(HouseSchema),
          DateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          DateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          Skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillStageSittingSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Stages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Skip: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          Take: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(StageReferenceSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
