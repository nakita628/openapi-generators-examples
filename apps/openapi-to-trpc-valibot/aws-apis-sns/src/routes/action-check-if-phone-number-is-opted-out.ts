import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionCheckIfPhoneNumberIsOptedOutRouter = t.router({
  getActionCheckIfPhoneNumberIsOptedOut: t.procedure
    .input(
      v.object({
        phoneNumber: v.string(),
        Action: v.literal('CheckIfPhoneNumberIsOptedOut'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCheckIfPhoneNumberIsOptedOut: t.procedure
    .input(
      v.object({
        Action: v.literal('CheckIfPhoneNumberIsOptedOut'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
