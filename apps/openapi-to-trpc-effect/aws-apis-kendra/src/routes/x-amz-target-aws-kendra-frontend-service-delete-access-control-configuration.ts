import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteAccessControlConfigurationRequestSchema,
  DeleteAccessControlConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfigurationRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceDeleteAccessControlConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteAccessControlConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteAccessControlConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
