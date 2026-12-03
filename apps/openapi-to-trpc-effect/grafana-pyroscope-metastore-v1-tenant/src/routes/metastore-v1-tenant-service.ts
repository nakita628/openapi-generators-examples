import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  MetastoreV1DeleteTenantRequestSchema,
  MetastoreV1DeleteTenantResponseSchema,
  MetastoreV1GetTenantRequestSchema,
  MetastoreV1GetTenantResponseSchema,
  MetastoreV1GetTenantsRequestSchema,
  MetastoreV1GetTenantsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const metastoreV1TenantServiceRouter = t.router({
  postMetastoreV1TenantServiceDeleteTenant: t.procedure
    .input(Schema.toStandardSchemaV1(MetastoreV1DeleteTenantRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1DeleteTenantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1TenantServiceGetTenant: t.procedure
    .input(Schema.toStandardSchemaV1(MetastoreV1GetTenantRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1GetTenantResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMetastoreV1TenantServiceGetTenants: t.procedure
    .input(Schema.toStandardSchemaV1(MetastoreV1GetTenantsRequestSchema))
    .output(Schema.toStandardSchemaV1(MetastoreV1GetTenantsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
