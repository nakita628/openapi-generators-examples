import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionListIdentitiesRouter = t.router({
  getActionListIdentities: t.procedure
    .input(
      z.object({
        IdentityType: z.enum(['EmailAddress', 'Domain']).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxItems: z.int().exactOptional(),
        Action: z.literal('ListIdentities'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListIdentities: t.procedure
    .input(
      z.object({
        MaxItems: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('ListIdentities'),
        Version: z.literal('2010-12-01'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
