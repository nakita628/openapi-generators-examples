import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListCustomVerificationEmailTemplatesRouter = t.router({
  getActionListCustomVerificationEmailTemplates: t.procedure
    .input(
      z.object({
        NextToken: z.string().exactOptional(),
        MaxResults: z.int().min(1).max(50).exactOptional(),
        Action: z.literal('ListCustomVerificationEmailTemplates'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListCustomVerificationEmailTemplates: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListCustomVerificationEmailTemplates'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
