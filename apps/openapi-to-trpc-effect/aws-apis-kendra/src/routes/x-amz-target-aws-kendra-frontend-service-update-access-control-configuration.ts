import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateAccessControlConfigurationRequestSchema,
  UpdateAccessControlConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfigurationRouter = t.router({
  postXAmzTargetAWSKendraFrontendServiceUpdateAccessControlConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAccessControlConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAccessControlConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
