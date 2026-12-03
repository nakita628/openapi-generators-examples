import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SMSReponseSchema, SMSRequestSchema } from '../components'

const t = initTRPC.create()

export const smsmultiRouter = t.router({
  postSmsmulti: t.procedure
    .input(Schema.toStandardSchemaV1(SMSRequestSchema))
    .output(Schema.toStandardSchemaV1(SMSReponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
