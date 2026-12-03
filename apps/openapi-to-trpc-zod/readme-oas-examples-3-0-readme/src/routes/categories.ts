import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CategorySchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .input(
      z.object({
        perPage: z.int().min(1).max(100).default(10).exactOptional(),
        page: z.int().min(1).default(1).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCategories: t.procedure.input(z.intersection(CategorySchema, z.any())).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCategoriesSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCategoriesSlug: t.procedure
    .input(
      z.object({
        slug: z.string(),
        title: z
          .string()
          .meta({
            description: 'A short title for the category. This is what will show in the sidebar.',
          })
          .exactOptional(),
        type: z
          .enum(['reference', 'guide'])
          .default('guide')
          .meta({
            description:
              'A category can be part of your reference or guide documentation, which is determined by this field.',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCategoriesSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCategoriesSlugDocs: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
