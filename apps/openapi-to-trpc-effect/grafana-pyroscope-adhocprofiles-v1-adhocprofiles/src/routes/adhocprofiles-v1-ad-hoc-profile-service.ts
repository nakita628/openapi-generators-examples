import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AdhocprofilesV1AdHocProfilesDiffRequestSchema,
  AdhocprofilesV1AdHocProfilesDiffResponseSchema,
  AdhocprofilesV1AdHocProfilesGetRequestSchema,
  AdhocprofilesV1AdHocProfilesGetResponseSchema,
  AdhocprofilesV1AdHocProfilesListRequestSchema,
  AdhocprofilesV1AdHocProfilesListResponseSchema,
  AdhocprofilesV1AdHocProfilesUploadRequestSchema,
} from '../components'

const t = initTRPC.create()

export const adhocprofilesV1AdHocProfileServiceRouter = t.router({
  postAdhocprofilesV1AdHocProfileServiceDiff: t.procedure
    .input(Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesDiffRequestSchema))
    .output(Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesDiffResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdhocprofilesV1AdHocProfileServiceGet: t.procedure
    .input(Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetRequestSchema))
    .output(Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdhocprofilesV1AdHocProfileServiceList: t.procedure
    .input(Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesListRequestSchema))
    .output(Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdhocprofilesV1AdHocProfileServiceUpload: t.procedure
    .input(Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesUploadRequestSchema))
    .output(Schema.toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
