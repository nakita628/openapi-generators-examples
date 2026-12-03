import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchV1Fields: t.procedure
    .input(v.partial(v.object({ callback: v.string() })))
    .output(v.array(FieldSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Organic: t.procedure
    .input(
      v.object({
        q: v.optional(v.string()),
        field: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          'identifier',
        ),
        size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(10000)), 1000),
        total_only: v.optional(v.boolean(), false),
        callback: v.optional(v.string()),
      }),
    )
    .output(OrganicResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchV1Scrape: t.procedure
    .input(
      v.object({
        q: v.optional(v.string()),
        field: v.optional(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(250)),
          'identifier',
        ),
        sort: v.optional(v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(250))),
        size: v.optional(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(10000)), 1000),
        cursor: v.optional(v.string()),
        total_only: v.optional(v.boolean(), false),
        callback: v.optional(v.string()),
      }),
    )
    .output(ScrapeResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
