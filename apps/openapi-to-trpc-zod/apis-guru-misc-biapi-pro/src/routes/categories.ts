import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CategorySchema, KeywordSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(
      z.object({
        categories: z.array(CategorySchema),
        total: z.number().meta({ description: 'total number of results' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesKeywords: t.procedure
    .input(z.object({ expand: z.string().exactOptional() }))
    .output(KeywordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesKeywordsIdKeyword: t.procedure
    .input(z.object({ id_keyword: z.int(), expand: z.string().exactOptional() }))
    .output(KeywordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
