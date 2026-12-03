import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeleteSMSSandboxPhoneNumberRouter = t.router({
  getActionDeleteSMSSandboxPhoneNumber: t.procedure
    .input(
      v.object({
        PhoneNumber: v.pipe(v.string(), v.regex(/^(\+[0-9]{8,}|[0-9]{0,9})$/), v.maxCodePoints(20)),
        Action: v.literal('DeleteSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteSMSSandboxPhoneNumber: t.procedure
    .input(
      v.object({
        Action: v.literal('DeleteSMSSandboxPhoneNumber'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
