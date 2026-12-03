import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['reputation', 'creation', 'name', 'modified'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAnswers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeAssociated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeBadges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['rank', 'name', 'type'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeComments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeCommentsToId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          toId: Schema.Number.check(Schema.isInt()),
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeFavorites: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes', 'added'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeInbox: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeInboxUnread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
          since: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeMentioned: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeMerges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeNotifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeNotificationsUnread: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMePrivileges: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestionsFeatured: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestionsNoAnswers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestionsUnaccepted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeQuestionsUnanswered: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeReputation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeReputationHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeReputationHistoryFull: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeSuggestedEdits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['creation', 'approval', 'rejection'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['popular', 'activity', 'name'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTagsTagsTopAnswers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.String,
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['activity', 'creation', 'votes'])),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTagsTagsTopQuestions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tags: Schema.String,
          order: Schema.optionalKey(Schema.Literals(['desc', 'asc'])),
          max: Schema.optionalKey(Schema.String),
          min: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals(['activity', 'creation', 'votes', 'hot', 'week', 'month', 'relevance']),
          ),
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTimeline: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          todate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTopAnswerTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeTopQuestionTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMeWritePermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pagesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          page: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          filter: Schema.optionalKey(Schema.String),
          callback: Schema.optionalKey(Schema.String),
          site: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
