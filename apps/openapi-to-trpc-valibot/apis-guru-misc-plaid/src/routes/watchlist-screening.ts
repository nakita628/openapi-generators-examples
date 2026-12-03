import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(WatchlistScreeningEntityCreateRequestSchema)
    .output(WatchlistScreeningEntityCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityGet: t.procedure
    .input(WatchlistScreeningEntityGetRequestSchema)
    .output(WatchlistScreeningEntityGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityHistoryList: t.procedure
    .input(WatchlistScreeningEntityHistoryListRequestSchema)
    .output(WatchlistScreeningEntityHistoryListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityHitList: t.procedure
    .input(WatchlistScreeningEntityHitListRequestSchema)
    .output(WatchlistScreeningEntityHitListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityList: t.procedure
    .input(WatchlistScreeningEntityListRequestSchema)
    .output(WatchlistScreeningEntityListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityProgramGet: t.procedure
    .input(WatchlistScreeningEntityProgramGetRequestSchema)
    .output(WatchlistScreeningEntityProgramGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityProgramList: t.procedure
    .input(WatchlistScreeningEntityProgramListRequestSchema)
    .output(WatchlistScreeningEntityProgramListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityReviewCreate: t.procedure
    .input(WatchlistScreeningEntityReviewCreateRequestSchema)
    .output(WatchlistScreeningEntityReviewCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityReviewList: t.procedure
    .input(WatchlistScreeningEntityReviewListRequestSchema)
    .output(WatchlistScreeningEntityReviewListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningEntityUpdate: t.procedure
    .input(WatchlistScreeningEntityUpdateRequestSchema)
    .output(WatchlistScreeningEntityUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualCreate: t.procedure
    .input(WatchlistScreeningIndividualCreateRequestSchema)
    .output(WatchlistScreeningIndividualCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualGet: t.procedure
    .input(WatchlistScreeningIndividualGetRequestSchema)
    .output(WatchlistScreeningIndividualGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualHistoryList: t.procedure
    .input(WatchlistScreeningIndividualHistoryListRequestSchema)
    .output(WatchlistScreeningIndividualHistoryListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualHitList: t.procedure
    .input(WatchlistScreeningIndividualHitListRequestSchema)
    .output(WatchlistScreeningIndividualHitListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualList: t.procedure
    .input(WatchlistScreeningIndividualListRequestSchema)
    .output(WatchlistScreeningIndividualListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualProgramGet: t.procedure
    .input(WatchlistScreeningIndividualProgramGetRequestSchema)
    .output(WatchlistScreeningIndividualProgramGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualProgramList: t.procedure
    .input(WatchlistScreeningIndividualProgramListRequestSchema)
    .output(WatchlistScreeningIndividualProgramListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualReviewCreate: t.procedure
    .input(WatchlistScreeningIndividualReviewCreateRequestSchema)
    .output(WatchlistScreeningIndividualReviewCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualReviewList: t.procedure
    .input(WatchlistScreeningIndividualReviewListRequestSchema)
    .output(WatchlistScreeningIndividualReviewListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWatchlistScreeningIndividualUpdate: t.procedure
    .input(WatchlistScreeningIndividualUpdateRequestSchema)
    .output(WatchlistScreeningIndividualUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
