import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productRouter = t.router({
  getProductEpid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ epid: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProductSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
