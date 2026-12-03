import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const badgesRouter = t.router({
  getBadges: t.procedure
    .input(
      v.object({
        inname: v.optional(v.string()),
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
  getBadgesName: t.procedure
    .input(
      v.object({
        inname: v.optional(v.string()),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['rank', 'name'])),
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
  getBadgesRecipients: t.procedure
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
  getBadgesTags: t.procedure
    .input(
      v.object({
        inname: v.optional(v.string()),
        order: v.optional(v.picklist(['desc', 'asc'])),
        max: v.optional(v.string()),
        min: v.optional(v.string()),
        sort: v.optional(v.picklist(['rank', 'name'])),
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
  getBadgesIds: t.procedure
    .input(
      v.object({
        ids: v.string(),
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
  getBadgesIdsRecipients: t.procedure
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
