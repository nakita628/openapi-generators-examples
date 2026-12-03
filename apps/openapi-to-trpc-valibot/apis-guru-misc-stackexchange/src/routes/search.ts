import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      v.object({
        tagged: v.optional(v.string()),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'relevance'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
        intitle: v.optional(v.string()),
        nottagged: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchAdvanced: t.procedure
    .input(
      v.object({
        tagged: v.optional(v.string()),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['activity', 'creation', 'votes', 'relevance'])),
        fromdate: v.optional(v.pipe(v.number(), v.integer())),
        todate: v.optional(v.pipe(v.number(), v.integer())),
        pagesize: v.optional(v.pipe(v.number(), v.integer())),
        page: v.optional(v.pipe(v.number(), v.integer())),
        filter: v.optional(v.string()),
        callback: v.optional(v.string()),
        site: v.string(),
        accepted: v.optional(v.union([v.literal(true), v.literal(false)])),
        answers: v.optional(v.pipe(v.number(), v.integer())),
        body: v.optional(v.string()),
        closed: v.optional(v.union([v.literal(true), v.literal(false)])),
        migrated: v.optional(v.union([v.literal(true), v.literal(false)])),
        notice: v.optional(v.union([v.literal(true), v.literal(false)])),
        nottagged: v.optional(v.string()),
        q: v.optional(v.string()),
        title: v.optional(v.string()),
        url: v.optional(v.string()),
        user: v.optional(v.pipe(v.number(), v.integer())),
        views: v.optional(v.pipe(v.number(), v.integer())),
        wiki: v.optional(v.union([v.literal(true), v.literal(false)])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
