import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['reputation', 'creation', 'name', 'modified'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAnswers: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAssociated: t.procedure
    .input(
      v.partial(
        v.object({
          pagesize: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          filter: v.string(),
          callback: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeBadges: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['rank', 'name', 'type'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeComments: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeCommentsToId: t.procedure
    .input(
      v.object({
        toId: v.pipe(v.number(), v.integer()),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFavorites: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'added'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeInbox: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeInboxUnread: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
        since: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeMentioned: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeMerges: t.procedure
    .input(
      v.partial(
        v.object({
          pagesize: v.pipe(v.number(), v.integer()),
          page: v.pipe(v.number(), v.integer()),
          filter: v.string(),
          callback: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeNotifications: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeNotificationsUnread: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePrivileges: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestions: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestionsFeatured: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestionsNoAnswers: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestionsUnaccepted: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestionsUnanswered: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeReputation: t.procedure
    .input(
      v.object({
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeReputationHistory: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeReputationHistoryFull: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeSuggestedEdits: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['creation', 'approval', 'rejection'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTags: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['popular', 'activity', 'name'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTagsTagsTopAnswers: t.procedure
    .input(
      v.object({
        tags: v.string(),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTagsTagsTopQuestions: t.procedure
    .input(
      v.object({
        tags: v.string(),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(
          v.picklist(['activity', 'creation', 'votes', 'hot', 'week', 'month', 'relevance']),
        ),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTimeline: t.procedure
    .input(
      v.object({
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTopAnswerTags: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTopQuestionTags: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeWritePermissions: t.procedure
    .input(
      v.object({
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
