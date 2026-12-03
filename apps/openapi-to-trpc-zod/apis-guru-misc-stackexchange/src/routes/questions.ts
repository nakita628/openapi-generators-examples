import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const questionsRouter = t.router({
  getQuestions: t.procedure
    .input(
      z.object({
        tagged: z.string().exactOptional(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z
          .enum(['activity', 'creation', 'votes', 'hot', 'week', 'month', 'relevance'])
          .exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuestionsFeatured: t.procedure
    .input(
      z.object({
        tagged: z.string().exactOptional(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuestionsNoAnswers: t.procedure
    .input(
      z.object({
        tagged: z.string().exactOptional(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuestionsUnanswered: t.procedure
    .input(
      z.object({
        tagged: z.string().exactOptional(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuestionsIds: t.procedure
    .input(
      z.object({
        ids: z.string(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuestionsIdsAnswers: t.procedure
    .input(
      z.object({
        ids: z.string(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuestionsIdsComments: t.procedure
    .input(
      z.object({
        ids: z.string(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['creation', 'votes']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuestionsIdsLinked: t.procedure
    .input(
      z.object({
        ids: z.string(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes', 'rank']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuestionsIdsRelated: t.procedure
    .input(
      z.object({
        ids: z.string(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes', 'rank']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuestionsIdsTimeline: t.procedure
    .input(
      z.object({
        ids: z.string(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
