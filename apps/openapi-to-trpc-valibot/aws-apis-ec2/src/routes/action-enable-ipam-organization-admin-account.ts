import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionEnableIpamOrganizationAdminAccountRouter = t.router({
  getActionEnableIpamOrganizationAdminAccount: t.procedure
    .input(
      v.object({
        DryRun: v.optional(v.boolean()),
        DelegatedAdminAccountId: v.string(),
        Action: v.literal('EnableIpamOrganizationAdminAccount'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionEnableIpamOrganizationAdminAccount: t.procedure
    .input(
      v.object({
        Action: v.literal('EnableIpamOrganizationAdminAccount'),
        Version: v.literal('2016-11-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
