import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionVerifySMSSandboxPhoneNumberRouter = t.router({
  getActionVerifySMSSandboxPhoneNumber: t.procedure
    .input(
      z.object({
        PhoneNumber: z
          .string()
          .regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/)
          .max(20),
        OneTimePassword: z
          .string()
          .regex(/^[0-9]+$/)
          .min(5)
          .max(8)
          .meta({
            description:
              'String of Origination/Destination address including phone numbers and email addresses',
          }),
        Action: z.literal('VerifySMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifySMSSandboxPhoneNumber: t.procedure
    .input(
      z.object({
        Action: z.literal('VerifySMSSandboxPhoneNumber'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
