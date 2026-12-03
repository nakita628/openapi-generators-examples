import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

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
      v.object({
        number: v.string(),
        barcodeformat: v.optional(v.string()),
        outputformat: v.optional(v.string()),
        widthfactor: v.optional(v.pipe(v.number(), v.integer())),
        totalheight: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBarcodeEncodeTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
