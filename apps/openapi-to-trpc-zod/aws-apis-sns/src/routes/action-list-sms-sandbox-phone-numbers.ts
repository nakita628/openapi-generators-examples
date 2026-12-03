import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListSMSSandboxPhoneNumbersRouter = t.router({
  getActionListSMSSandboxPhoneNumbers: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(100).exactOptional(),
        Action: z.literal('ListSMSSandboxPhoneNumbers'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListSMSSandboxPhoneNumbers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListSMSSandboxPhoneNumbers'),
        Version: z.literal('2010-03-31'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
