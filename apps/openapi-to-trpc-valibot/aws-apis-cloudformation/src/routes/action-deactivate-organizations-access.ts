import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ActionDeactivateOrganizationsAccessRouter = t.router({
  getActionDeactivateOrganizationsAccess: t.procedure
    .input(
      v.object({
        Action: v.literal('DeactivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeactivateOrganizationsAccess: t.procedure
    .input(
      v.object({
        Action: v.literal('DeactivateOrganizationsAccess'),
        Version: v.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
