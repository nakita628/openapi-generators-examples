import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const questionsRouter = t.router({
  getQuestions: t.procedure
    .input(
      v.object({
        tagged: v.optional(v.string()),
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
  getQuestionsFeatured: t.procedure
    .input(
      v.object({
        tagged: v.optional(v.string()),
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
  getQuestionsNoAnswers: t.procedure
    .input(
      v.object({
        tagged: v.optional(v.string()),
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
  getQuestionsUnanswered: t.procedure
    .input(
      v.object({
        tagged: v.optional(v.string()),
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
  getQuestionsIds: t.procedure
    .input(
      v.object({
        ids: v.string(),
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
  getQuestionsIdsAnswers: t.procedure
    .input(
      v.object({
        ids: v.string(),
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
  getQuestionsIdsComments: t.procedure
    .input(
      v.object({
        ids: v.string(),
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
  getQuestionsIdsLinked: t.procedure
    .input(
      v.object({
        ids: v.string(),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'rank'])),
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
  getQuestionsIdsRelated: t.procedure
    .input(
      v.object({
        ids: v.string(),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'rank'])),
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
  getQuestionsIdsTimeline: t.procedure
    .input(
      v.object({
        ids: v.string(),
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
})
