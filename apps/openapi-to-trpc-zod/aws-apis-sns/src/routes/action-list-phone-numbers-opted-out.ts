import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListPhoneNumbersOptedOutRouter = t.router({
  getActionListPhoneNumbersOptedOut: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        Action: z.literal('ListPhoneNumbersOptedOut'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListPhoneNumbersOptedOut: t.procedure
    .input(
      z.object({
        nextToken: z.string().exactOptional(),
        Action: z.literal('ListPhoneNumbersOptedOut'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
