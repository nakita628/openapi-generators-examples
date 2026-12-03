import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductListSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ latitude: Schema.Number, longitude: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
