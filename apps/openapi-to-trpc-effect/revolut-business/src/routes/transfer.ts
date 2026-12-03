import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransferRequestSchema, TransferResponseSchema } from '../components'

const t = initTRPC.create()

export const transferRouter = t.router({
  postTransfer: t.procedure
    .input(Schema.toStandardSchemaV1(TransferRequestSchema))
    .output(Schema.toStandardSchemaV1(TransferResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
