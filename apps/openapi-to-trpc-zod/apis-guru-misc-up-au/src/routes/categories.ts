import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetCategoryResponseSchema, ListCategoriesResponseSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(z.object({ 'filter[parent]': z.string().exactOptional() }))
    .output(ListCategoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(GetCategoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
