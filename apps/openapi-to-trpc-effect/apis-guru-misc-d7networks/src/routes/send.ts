import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SendSMSRequestSchema } from '../components'

const t = initTRPC.create()

export const sendRouter = t.router({
  postSend: t.procedure.input(Schema.toStandardSchemaV1(SendSMSRequestSchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
