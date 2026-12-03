import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateInstanceAccessControlAttributeConfigurationRequestSchema,
  CreateInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfigurationRouter =
  t.router({
    postXAmzTargetSWBExternalServiceCreateInstanceAccessControlAttributeConfiguration: t.procedure
      .input(
        Schema.toStandardSchemaV1(CreateInstanceAccessControlAttributeConfigurationRequestSchema),
      )
      .output(
        Schema.toStandardSchemaV1(CreateInstanceAccessControlAttributeConfigurationResponseSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
