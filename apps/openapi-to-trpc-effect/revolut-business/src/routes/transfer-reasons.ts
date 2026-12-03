import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TransferReasonsSchema } from '../components'

const t = initTRPC.create()

export const transferReasonsRouter = t.router({
  getTransferReasons: t.procedure
    .output(Schema.toStandardSchemaV1(TransferReasonsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
