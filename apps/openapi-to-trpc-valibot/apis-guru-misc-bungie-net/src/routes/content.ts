import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ContentRouter = t.router({
  getContentGetContentByIdIdLocale: t.procedure
    .input(
      v.object({
        head: v.optional(v.boolean()),
        id: v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        locale: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentGetContentByTagAndTypeTagTypeLocale: t.procedure
    .input(
      v.object({
        head: v.optional(v.boolean()),
        locale: v.string(),
        tag: v.string(),
        type: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentGetContentTypeType: t.procedure.input(v.object({ type: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getContentRssNewsArticlesPageToken: t.procedure
    .input(
      v.object({
        categoryfilter: v.optional(v.string()),
        includebody: v.optional(v.boolean()),
        pageToken: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchLocale: t.procedure
    .input(
      v.object({
        ctype: v.optional(v.string()),
        currentpage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        head: v.optional(v.boolean()),
        locale: v.string(),
        searchtext: v.optional(v.string()),
        source: v.optional(v.string()),
        tag: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchContentByTagAndTypeTagTypeLocale: t.procedure
    .input(
      v.object({
        currentpage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        head: v.optional(v.boolean()),
        itemsperpage: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        locale: v.string(),
        tag: v.string(),
        type: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getContentSearchHelpArticlesSearchtextSize: t.procedure
    .input(v.object({ searchtext: v.string(), size: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
