import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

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
      z.object({
        number: z.string(),
        barcodeformat: z.string().exactOptional(),
        outputformat: z.string().exactOptional(),
        widthfactor: z.int().exactOptional(),
        totalheight: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBarcodeEncodeTypes: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
