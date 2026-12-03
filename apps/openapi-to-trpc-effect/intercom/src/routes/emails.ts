import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmailListSchema, EmailSettingSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure.output(Schema.toStandardSchemaV1(EmailListSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(EmailSettingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
