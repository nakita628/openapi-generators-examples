import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { EmailListSchema, EmailSettingSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure.output(EmailListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailsId: t.procedure
    .input(v.object({ id: v.string() }))
    .output(EmailSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
