import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      z.object({
        tagged: z.string().exactOptional(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
        intitle: z.string().exactOptional(),
        nottagged: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchAdvanced: t.procedure
    .input(
      z.object({
        tagged: z.string().exactOptional(),
        order: z.enum(['desc', 'asc']).exactOptional(),
        max: z.string().exactOptional(),
        min: z.string().exactOptional(),
        sort: z.enum(['activity', 'creation', 'votes', 'relevance']).exactOptional(),
        fromdate: z.int().exactOptional(),
        todate: z.int().exactOptional(),
        pagesize: z.int().exactOptional(),
        page: z.int().exactOptional(),
        filter: z.string().exactOptional(),
        callback: z.string().exactOptional(),
        site: z.string(),
        accepted: z.union([z.literal(true), z.literal(false)]).exactOptional(),
        answers: z.int().exactOptional(),
        body: z.string().exactOptional(),
        closed: z.union([z.literal(true), z.literal(false)]).exactOptional(),
        migrated: z.union([z.literal(true), z.literal(false)]).exactOptional(),
        notice: z.union([z.literal(true), z.literal(false)]).exactOptional(),
        nottagged: z.string().exactOptional(),
        q: z.string().exactOptional(),
        title: z.string().exactOptional(),
        url: z.string().exactOptional(),
        user: z.int().exactOptional(),
        views: z.int().exactOptional(),
        wiki: z.union([z.literal(true), z.literal(false)]).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
