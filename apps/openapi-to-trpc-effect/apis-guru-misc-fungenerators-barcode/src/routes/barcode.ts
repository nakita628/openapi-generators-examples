import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const barcodeRouter = t.router({
  postBarcodeDecode: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBarcodeDecodeTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getBarcodeEncode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          number: Schema.String,
          barcodeformat: Schema.optionalKey(Schema.String),
          outputformat: Schema.optionalKey(Schema.String),
          widthfactor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalheight: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBarcodeEncodeTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
