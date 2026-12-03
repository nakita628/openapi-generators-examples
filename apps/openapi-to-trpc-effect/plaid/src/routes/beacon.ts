import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  BeaconAccountRiskEvaluateRequestSchema,
  BeaconAccountRiskEvaluateResponseSchema,
  BeaconDuplicateGetRequestSchema,
  BeaconDuplicateGetResponseSchema,
  BeaconReportCreateRequestSchema,
  BeaconReportCreateResponseSchema,
  BeaconReportGetRequestSchema,
  BeaconReportGetResponseSchema,
  BeaconReportListRequestSchema,
  BeaconReportListResponseSchema,
  BeaconReportSyndicationGetRequestSchema,
  BeaconReportSyndicationGetResponseSchema,
  BeaconReportSyndicationListRequestSchema,
  BeaconReportSyndicationListResponseSchema,
  BeaconUserAccountInsightsGetRequestSchema,
  BeaconUserAccountInsightsGetResponseSchema,
  BeaconUserCreateRequestSchema,
  BeaconUserCreateResponseSchema,
  BeaconUserGetRequestSchema,
  BeaconUserGetResponseSchema,
  BeaconUserHistoryListRequestSchema,
  BeaconUserHistoryListResponseSchema,
  BeaconUserReviewRequestSchema,
  BeaconUserUpdateRequestSchema,
  BeaconUserUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const beaconRouter = t.router({
  postBeaconAccountRiskV1Evaluate: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconAccountRiskEvaluateRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconAccountRiskEvaluateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserCreate: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconUserCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconUserCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserGet: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconUserGetRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconUserGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserReview: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconUserReviewRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconUserGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportCreate: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconReportCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconReportCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportList: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconReportListRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconReportListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportSyndicationList: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconReportSyndicationListRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconReportSyndicationListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportGet: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconReportGetRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconReportGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportSyndicationGet: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconReportSyndicationGetRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconReportSyndicationGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconUserUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconUserUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconDuplicateGet: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconDuplicateGetRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconDuplicateGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserHistoryList: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconUserHistoryListRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconUserHistoryListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserAccountInsightsGet: t.procedure
    .input(Schema.toStandardSchemaV1(BeaconUserAccountInsightsGetRequestSchema))
    .output(Schema.toStandardSchemaV1(BeaconUserAccountInsightsGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
