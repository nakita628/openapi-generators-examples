import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const answersRouter = t.router({
  getAnswers: t.procedure
    .input(
      z.object({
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
  getAnswersIds: t.procedure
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
  getAnswersIdsComments: t.procedure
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
})
