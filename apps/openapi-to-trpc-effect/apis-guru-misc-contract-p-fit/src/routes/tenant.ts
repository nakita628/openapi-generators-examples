import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { TenantModelGetSchema, TenantModelPatchSchema } from '../components'

const t = initTRPC.create()

export const tenantRouter = t.router({
  deleteTenant: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchTenantActivate: t.procedure
    .input(Schema.toStandardSchemaV1(TenantModelPatchSchema))
    .output(Schema.toStandardSchemaV1(TenantModelGetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
