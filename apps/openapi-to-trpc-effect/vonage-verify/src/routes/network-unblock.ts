import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { NetworkUnblockResponseOkSchema, NetworkUnblockSchema } from '../components'

const t = initTRPC.create()

export const networkUnblockRouter = t.router({
  postNetworkUnblock: t.procedure
    .input(Schema.toStandardSchemaV1(NetworkUnblockSchema))
    .output(Schema.toStandardSchemaV1(NetworkUnblockResponseOkSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
