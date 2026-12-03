import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionVerifySMSSandboxPhoneNumberRouter = t.router({
  getActionVerifySMSSandboxPhoneNumber: t.procedure
    .input(
      v.object({
        PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
        OneTimePassword: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/), v.minCodePoints(5), v.maxCodePoints(8)),
          v.description(
            'String of Origination/Destination address including phone numbers and email addresses',
          ),
        ),
        Action: v.literal('VerifySMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionVerifySMSSandboxPhoneNumber: t.procedure
    .input(
      v.object({
        Action: v.literal('VerifySMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
