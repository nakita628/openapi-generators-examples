import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ActionActivateOrganizationsAccessRouter = t.router({
  getActionActivateOrganizationsAccess: t.procedure
    .input(
      z.object({
        Action: z.literal('ActivateOrganizationsAccess'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionActivateOrganizationsAccess: t.procedure
    .input(
      z.object({
        Action: z.literal('ActivateOrganizationsAccess'),
        Version: z.literal('2010-05-15'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
