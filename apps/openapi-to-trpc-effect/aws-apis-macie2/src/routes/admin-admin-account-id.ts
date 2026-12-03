import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableOrganizationAdminAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const adminAdminAccountIdRouter = t.router({
  deleteAdminAdminAccountId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ adminAccountId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DisableOrganizationAdminAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
