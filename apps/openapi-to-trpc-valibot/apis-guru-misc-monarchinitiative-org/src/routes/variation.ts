import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { AssociationSchema, PageOfVariantSetsSchema, VariantSetSchema } from '../components'

const t = initTRPC.create()

export const variationRouter = t.router({
  getVariationSet: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(
          v.union([
            v.literal(2),
            v.literal(10),
            v.literal(20),
            v.literal(30),
            v.literal(40),
            v.literal(50),
          ]),
          10,
        ),
      }),
    )
    .output(PageOfVariantSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariationSet: t.procedure.input(VariantSetSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getVariationSetAnalyzeId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(v.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariationSetArchiveYearMonthDay: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer()),
        month: v.pipe(v.number(), v.integer()),
        day: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(
          v.union([
            v.literal(2),
            v.literal(10),
            v.literal(20),
            v.literal(30),
            v.literal(40),
            v.literal(50),
          ]),
          10,
        ),
      }),
    )
    .output(PageOfVariantSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariationSetId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(VariantSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVariationSetId: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.pipe(v.string(), v.description('Article content')),
        category: v.optional(v.string()),
        category_id: v.optional(v.pipe(v.number(), v.integer())),
        pub_date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        title: v.pipe(v.string(), v.description('Article title')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariationSetId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
