import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(BeaconAccountRiskEvaluateRequestSchema)
    .output(BeaconAccountRiskEvaluateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserCreate: t.procedure
    .input(BeaconUserCreateRequestSchema)
    .output(BeaconUserCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserGet: t.procedure
    .input(BeaconUserGetRequestSchema)
    .output(BeaconUserGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserReview: t.procedure
    .input(BeaconUserReviewRequestSchema)
    .output(BeaconUserGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportCreate: t.procedure
    .input(BeaconReportCreateRequestSchema)
    .output(BeaconReportCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportList: t.procedure
    .input(BeaconReportListRequestSchema)
    .output(BeaconReportListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportSyndicationList: t.procedure
    .input(BeaconReportSyndicationListRequestSchema)
    .output(BeaconReportSyndicationListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportGet: t.procedure
    .input(BeaconReportGetRequestSchema)
    .output(BeaconReportGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconReportSyndicationGet: t.procedure
    .input(BeaconReportSyndicationGetRequestSchema)
    .output(BeaconReportSyndicationGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserUpdate: t.procedure
    .input(BeaconUserUpdateRequestSchema)
    .output(BeaconUserUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconDuplicateGet: t.procedure
    .input(BeaconDuplicateGetRequestSchema)
    .output(BeaconDuplicateGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserHistoryList: t.procedure
    .input(BeaconUserHistoryListRequestSchema)
    .output(BeaconUserHistoryListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBeaconUserAccountInsightsGet: t.procedure
    .input(BeaconUserAccountInsightsGetRequestSchema)
    .output(BeaconUserAccountInsightsGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
