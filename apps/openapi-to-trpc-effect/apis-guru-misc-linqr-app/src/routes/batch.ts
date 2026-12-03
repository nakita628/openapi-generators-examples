import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AutoQRCodeBatchSchema } from '../components'

const t = initTRPC.create()

export const batchRouter = t.router({
  postBatchQrcode: t.procedure
    .input(Schema.toStandardSchemaV1(AutoQRCodeBatchSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
