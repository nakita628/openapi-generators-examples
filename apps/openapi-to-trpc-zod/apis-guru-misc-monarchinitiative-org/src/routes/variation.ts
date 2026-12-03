import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { AssociationSchema, PageOfVariantSetsSchema, VariantSetSchema } from '../components'

const t = initTRPC.create()

export const variationRouter = t.router({
  getVariationSet: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        per_page: z
          .union([
            z.literal(2),
            z.literal(10),
            z.literal(20),
            z.literal(30),
            z.literal(40),
            z.literal(50),
          ])
          .default(10)
          .exactOptional(),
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
    .input(z.object({ id: z.string() }))
    .output(z.array(AssociationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariationSetArchiveYearMonthDay: t.procedure
    .input(
      z.object({
        year: z.int(),
        month: z.int(),
        day: z.int(),
        page: z.int().default(1).exactOptional(),
        per_page: z
          .union([
            z.literal(2),
            z.literal(10),
            z.literal(20),
            z.literal(30),
            z.literal(40),
            z.literal(50),
          ])
          .default(10)
          .exactOptional(),
      }),
    )
    .output(PageOfVariantSetsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariationSetId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(VariantSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVariationSetId: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z.string().meta({ description: 'Article content' }),
        category: z.string().exactOptional(),
        category_id: z.int().exactOptional(),
        pub_date: z.iso.datetime({ offset: true }).exactOptional(),
        title: z.string().meta({ description: 'Article title' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariationSetId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
