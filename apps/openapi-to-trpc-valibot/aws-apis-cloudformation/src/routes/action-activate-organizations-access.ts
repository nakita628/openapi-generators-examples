import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionActivateOrganizationsAccessRouter = t.router({
  getActionActivateOrganizationsAccess: t.procedure
    .input(
      v.object({
        Action: v.literal('ActivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionActivateOrganizationsAccess: t.procedure
    .input(
      v.object({
        Action: v.literal('ActivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
