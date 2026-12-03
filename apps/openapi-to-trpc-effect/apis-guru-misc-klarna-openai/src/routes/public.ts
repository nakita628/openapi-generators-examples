import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProductResponseSchema } from '../components'

const t = initTRPC.create()

export const publicRouter = t.router({
  getPublicOpenaiV0Products: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.String,
          size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          budget: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProductResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
