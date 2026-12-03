import { initTRPC, TRPCError } from '@trpc/server'
import { CreateTapeWithBarcodeInputSchema, CreateTapeWithBarcodeOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateTapeWithBarcodeRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateTapeWithBarcode: t.procedure
    .input(CreateTapeWithBarcodeInputSchema)
    .output(CreateTapeWithBarcodeOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
