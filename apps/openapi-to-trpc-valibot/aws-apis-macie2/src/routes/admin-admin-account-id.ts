import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DisableOrganizationAdminAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const adminAdminAccountIdRouter = t.router({
  deleteAdminAdminAccountId: t.procedure
    .input(v.object({ adminAccountId: v.string() }))
    .output(DisableOrganizationAdminAccountResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
