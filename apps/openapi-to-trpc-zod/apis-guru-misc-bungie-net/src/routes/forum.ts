import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ForumRouter = t.router({
  getForumGetCoreTopicsPagedPageSortQuickDateCategoryFilter: t.procedure
    .input(
      z.object({
        categoryFilter: z.int32(),
        locales: z.string().exactOptional(),
        page: z.int32(),
        quickDate: z.int32(),
        sort: z.int(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetForumTagSuggestions: t.procedure
    .input(z.object({ partialtag: z.string().exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetPostAndParentChildPostId: t.procedure
    .input(
      z.object({
        childPostId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        showbanned: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetPostAndParentAwaitingApprovalChildPostId: t.procedure
    .input(
      z.object({
        childPostId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        showbanned: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetPostsThreadedPagedParentPostIdPagePageSizeReplySizeGetParentPostRootThreadModeSortMode:
    t.procedure
      .input(
        z.object({
          getParentPost: z.boolean(),
          page: z.int32(),
          pageSize: z.int32(),
          parentPostId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          replySize: z.int32(),
          rootThreadMode: z.boolean(),
          showbanned: z.string().exactOptional(),
          sortMode: z.int32(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getForumGetPostsThreadedPagedFromChildChildPostIdPagePageSizeReplySizeRootThreadModeSortMode:
    t.procedure
      .input(
        z.object({
          childPostId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          page: z.int32(),
          pageSize: z.int32(),
          replySize: z.int32(),
          rootThreadMode: z.boolean(),
          showbanned: z.string().exactOptional(),
          sortMode: z.int32(),
        }),
      )
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getForumGetTopicForContentContentId: t.procedure
    .input(
      z.object({
        contentId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumGetTopicsPagedPagePageSizeGroupSortQuickDateCategoryFilter: t.procedure
    .input(
      z.object({
        categoryFilter: z.int32(),
        group: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
        locales: z.string().exactOptional(),
        page: z.int32(),
        pageSize: z.int32(),
        quickDate: z.int32(),
        sort: z.int(),
        tagstring: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getForumPollTopicId: t.procedure
    .input(
      z.object({
        topicId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postForumRecruitSummaries: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
