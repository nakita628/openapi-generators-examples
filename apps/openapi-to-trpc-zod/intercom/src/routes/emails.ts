import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { EmailListSchema, EmailSettingSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  getEmails: t.procedure.output(EmailListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getEmailsId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(EmailSettingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
