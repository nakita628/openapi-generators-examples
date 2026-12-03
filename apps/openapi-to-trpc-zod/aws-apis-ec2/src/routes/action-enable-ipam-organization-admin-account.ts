import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionEnableIpamOrganizationAdminAccountRouter = t.router({
  getActionEnableIpamOrganizationAdminAccount: t.procedure
    .input(
      z.object({
        DryRun: z.boolean().exactOptional(),
        DelegatedAdminAccountId: z.string(),
        Action: z.literal('EnableIpamOrganizationAdminAccount'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableIpamOrganizationAdminAccount: t.procedure
    .input(
      z.object({
        Action: z.literal('EnableIpamOrganizationAdminAccount'),
        Version: z.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
