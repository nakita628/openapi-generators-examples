import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendToPosFailedSchema } from '../components'

const t = initTRPC.create()

export const sendToPosFailedRouter = t.router({
  postSendToPosFailed: t.procedure
    .input(Schema.toStandardSchemaV1(SendToPosFailedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
