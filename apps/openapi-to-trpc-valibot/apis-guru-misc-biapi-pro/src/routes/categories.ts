import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CategorySchema, KeywordSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(
      v.object({
        categories: v.array(CategorySchema),
        total: v.optional(v.pipe(v.number(), v.description('total number of results'))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategoriesKeywords: t.procedure
    .input(v.partial(v.object({ expand: v.string() })))
    .output(KeywordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesKeywordsIdKeyword: t.procedure
    .input(
      v.object({ id_keyword: v.pipe(v.number(), v.integer()), expand: v.optional(v.string()) }),
    )
    .output(KeywordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
