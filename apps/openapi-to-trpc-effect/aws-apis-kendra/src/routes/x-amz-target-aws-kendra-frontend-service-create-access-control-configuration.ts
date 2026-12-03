import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateAccessControlConfigurationRequestSchema,
  CreateAccessControlConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceCreateAccessControlConfigurationRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceCreateAccessControlConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccessControlConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAccessControlConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
