import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDescribeOrganizationsAccessRouter = t.router({
  getActionDescribeOrganizationsAccess: t.procedure
    .input(
      v.object({
        CallAs: v.optional(v.picklist(['SELF', 'DELEGATED_ADMIN'])),
        Action: v.literal('DescribeOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDescribeOrganizationsAccess: t.procedure
    .input(
      v.object({
        Action: v.literal('DescribeOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
