import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DisableOrganizationAdminAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const adminAdminAccountIdRouter = t.router({
  deleteAdminAdminAccountId: t.procedure
    .input(z.object({ adminAccountId: z.string() }))
    .output(DisableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
