import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeleteSMSSandboxPhoneNumberRouter = t.router({
  getActionDeleteSMSSandboxPhoneNumber: t.procedure
    .input(
      z.object({
        PhoneNumber: z
          .string()
          .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .max(20),
        Action: z.literal('DeleteSMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSMSSandboxPhoneNumber: t.procedure
    .input(
      z.object({
        Action: z.literal('DeleteSMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
