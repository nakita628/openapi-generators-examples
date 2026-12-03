import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionDeactivateOrganizationsAccessRouter = t.router({
  getActionDeactivateOrganizationsAccess: t.procedure
    .input(
      z.object({
        Action: z.literal('DeactivateOrganizationsAccess'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeactivateOrganizationsAccess: t.procedure
    .input(
      z.object({
        Action: z.literal('DeactivateOrganizationsAccess'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
