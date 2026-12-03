import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BulkSMSRequestSchema } from '../components'

const t = initTRPC.create()

export const sendbatchRouter = t.router({
  postSendbatch: t.procedure.input(Schema.toStandardSchemaV1(BulkSMSRequestSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
