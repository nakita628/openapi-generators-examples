import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const categoriesRouter = t.router({
  getCategories: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.String)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCategoriesCategory: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.String })))
    .output(Schema.toStandardSchemaV1(StringEndpointSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
