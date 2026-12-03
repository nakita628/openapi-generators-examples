import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CategoriesGetRequestSchema, CategoriesGetResponseSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  postCategoriesGet: t.procedure
    .input(Schema.toStandardSchemaV1(CategoriesGetRequestSchema))
    .output(Schema.toStandardSchemaV1(CategoriesGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
