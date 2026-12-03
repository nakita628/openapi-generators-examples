import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionListPhoneNumbersOptedOutRouter = t.router({
  getActionListPhoneNumbersOptedOut: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        Action: v.literal('ListPhoneNumbersOptedOut'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPhoneNumbersOptedOut: t.procedure
    .input(
      v.object({
        nextToken: v.optional(v.string()),
        Action: v.literal('ListPhoneNumbersOptedOut'),
        Version: v.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
