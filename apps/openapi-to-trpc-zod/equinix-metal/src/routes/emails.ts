import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CreateEmailInputSchema, EmailSchema } from '../components'

const t = initTRPC.create()

export const emailsRouter = t.router({
  postEmails: t.procedure
    .input(CreateEmailInputSchema)
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEmailsId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(EmailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEmailsId: t.procedure
    .input(z.object({ id: z.uuid(), default: z.boolean().exactOptional() }))
    .output(EmailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEmailsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
