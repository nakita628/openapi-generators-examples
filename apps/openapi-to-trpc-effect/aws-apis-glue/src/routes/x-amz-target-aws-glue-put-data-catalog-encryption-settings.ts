import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutDataCatalogEncryptionSettingsRequestSchema,
  PutDataCatalogEncryptionSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGluePutDataCatalogEncryptionSettingsRouter = t.router({
  postXAmzTargetAWSGluePutDataCatalogEncryptionSettings: t.procedure
    .input(Schema.toStandardSchemaV1(PutDataCatalogEncryptionSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutDataCatalogEncryptionSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
