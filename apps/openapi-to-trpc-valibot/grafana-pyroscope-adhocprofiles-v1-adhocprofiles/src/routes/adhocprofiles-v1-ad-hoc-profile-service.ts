import { initTRPC, TRPCError } from '@trpc/server'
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
    .input(AdhocprofilesV1AdHocProfilesDiffRequestSchema)
    .output(AdhocprofilesV1AdHocProfilesDiffResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdhocprofilesV1AdHocProfileServiceGet: t.procedure
    .input(AdhocprofilesV1AdHocProfilesGetRequestSchema)
    .output(AdhocprofilesV1AdHocProfilesGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdhocprofilesV1AdHocProfileServiceList: t.procedure
    .input(AdhocprofilesV1AdHocProfilesListRequestSchema)
    .output(AdhocprofilesV1AdHocProfilesListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdhocprofilesV1AdHocProfileServiceUpload: t.procedure
    .input(AdhocprofilesV1AdHocProfilesUploadRequestSchema)
    .output(AdhocprofilesV1AdHocProfilesGetResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
