import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetCategoryResponseSchema, ListCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(v.partial(v.object({ 'filter[parent]': v.string() })))
    .output(ListCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(GetCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
