import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SMSReponseSchema, SmsUniqueRequestSchema } from '../components'

const t = initTRPC.create()

export const smsRouter = t.router({
  postSms: t.procedure
    .input(Schema.toStandardSchemaV1(SmsUniqueRequestSchema))
    .output(Schema.toStandardSchemaV1(SMSReponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
