import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTapeWithBarcodeInputSchema, CreateTapeWithBarcodeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateTapeWithBarcodeRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateTapeWithBarcode: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTapeWithBarcodeInputSchema))
    .output(Schema.toStandardSchemaV1(CreateTapeWithBarcodeOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
