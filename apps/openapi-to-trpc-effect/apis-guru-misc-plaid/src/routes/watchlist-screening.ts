import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  WatchlistScreeningEntityCreateRequestSchema,
  WatchlistScreeningEntityCreateResponseSchema,
  WatchlistScreeningEntityGetRequestSchema,
  WatchlistScreeningEntityGetResponseSchema,
  WatchlistScreeningEntityHistoryListRequestSchema,
  WatchlistScreeningEntityHistoryListResponseSchema,
  WatchlistScreeningEntityHitListRequestSchema,
  WatchlistScreeningEntityHitListResponseSchema,
  WatchlistScreeningEntityListRequestSchema,
  WatchlistScreeningEntityListResponseSchema,
  WatchlistScreeningEntityProgramGetRequestSchema,
  WatchlistScreeningEntityProgramGetResponseSchema,
  WatchlistScreeningEntityProgramListRequestSchema,
  WatchlistScreeningEntityProgramListResponseSchema,
  WatchlistScreeningEntityReviewCreateRequestSchema,
  WatchlistScreeningEntityReviewCreateResponseSchema,
  WatchlistScreeningEntityReviewListRequestSchema,
  WatchlistScreeningEntityReviewListResponseSchema,
  WatchlistScreeningEntityUpdateRequestSchema,
  WatchlistScreeningEntityUpdateResponseSchema,
  WatchlistScreeningIndividualCreateRequestSchema,
  WatchlistScreeningIndividualCreateResponseSchema,
  WatchlistScreeningIndividualGetRequestSchema,
  WatchlistScreeningIndividualGetResponseSchema,
  WatchlistScreeningIndividualHistoryListRequestSchema,
  WatchlistScreeningIndividualHistoryListResponseSchema,
  WatchlistScreeningIndividualHitListRequestSchema,
  WatchlistScreeningIndividualHitListResponseSchema,
  WatchlistScreeningIndividualListRequestSchema,
  WatchlistScreeningIndividualListResponseSchema,
  WatchlistScreeningIndividualProgramGetRequestSchema,
  WatchlistScreeningIndividualProgramGetResponseSchema,
  WatchlistScreeningIndividualProgramListRequestSchema,
  WatchlistScreeningIndividualProgramListResponseSchema,
  WatchlistScreeningIndividualReviewCreateRequestSchema,
  WatchlistScreeningIndividualReviewCreateResponseSchema,
  WatchlistScreeningIndividualReviewListRequestSchema,
  WatchlistScreeningIndividualReviewListResponseSchema,
  WatchlistScreeningIndividualUpdateRequestSchema,
  WatchlistScreeningIndividualUpdateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const watchlistScreeningRouter = t.router({
  postWatchlistScreeningEntityCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityGet: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityGetRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityHistoryList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityHistoryListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityHistoryListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityHitList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityHitListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityHitListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityProgramGet: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityProgramGetRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityProgramGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityProgramList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityProgramListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityProgramListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityReviewCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityReviewCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityReviewCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityReviewList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityReviewListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityReviewListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningEntityUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningEntityUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualGet: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualGetRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualHistoryList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualHistoryListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualHistoryListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualHitList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualHitListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualHitListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualProgramGet: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualProgramGetRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualProgramGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualProgramList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualProgramListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualProgramListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualReviewCreate: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualReviewCreateRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualReviewCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualReviewList: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualReviewListRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualReviewListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(WatchlistScreeningIndividualUpdateRequestSchema))
    .output(Schema.toStandardSchemaV1(WatchlistScreeningIndividualUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
