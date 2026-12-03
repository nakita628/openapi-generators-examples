import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrandListSchema, BrandSchema } from '../components'

const t = initTRPC.create()

export const brandsRouter = t.router({
  getBrands: t.procedure.output(Schema.toStandardSchemaV1(BrandListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBrandsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BrandSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
