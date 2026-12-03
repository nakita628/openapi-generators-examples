import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetDataCatalogEncryptionSettingsRequestSchema,
  GetDataCatalogEncryptionSettingsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDataCatalogEncryptionSettingsRouter = t.router({
  postXAmzTargetAWSGlueGetDataCatalogEncryptionSettings: t.procedure
    .input(Schema.toStandardSchemaV1(GetDataCatalogEncryptionSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetDataCatalogEncryptionSettingsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
