import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const tagsRouter = t.router({
  getTags: t.procedure
    .input(
      v.object({
        inname: v.optional(v.string()),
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
  getTagsModeratorOnly: t.procedure
    .input(
      v.object({
        inname: v.optional(v.string()),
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
  getTagsRequired: t.procedure
    .input(
      v.object({
        inname: v.optional(v.string()),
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
  getTagsSynonyms: t.procedure
    .input(
      v.object({
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['creation', 'applied', 'activity'])),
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
  getTagsTagsFaq: t.procedure
    .input(
      v.object({
        tags: v.string(),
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
  getTagsTagsInfo: t.procedure
    .input(
      v.object({
        tags: v.string(),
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
  getTagsTagsRelated: t.procedure
    .input(
      v.object({
        tags: v.string(),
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
  getTagsTagsSynonyms: t.procedure
    .input(
      v.object({
        tags: v.string(),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['creation', 'applied', 'activity'])),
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
  getTagsTagsWikis: t.procedure
    .input(
      v.object({
        tags: v.string(),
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
  getTagsTagTopAnswerersPeriod: t.procedure
    .input(
      v.object({
        tag: v.string(),
        period: v.picklist(['all_time', 'month']),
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
  getTagsTagTopAskersPeriod: t.procedure
    .input(
      v.object({
        tag: v.string(),
        period: v.picklist(['all_time', 'month']),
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
