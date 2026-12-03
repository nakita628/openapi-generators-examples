import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateInstanceAccessControlAttributeConfigurationRequestSchema,
  UpdateInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfigurationRouter =
  t.router({
    postXAmzTargetSWBExternalServiceUpdateInstanceAccessControlAttributeConfiguration: t.procedure
      .input(
        Schema.toStandardSchemaV1(UpdateInstanceAccessControlAttributeConfigurationRequestSchema),
      )
      .output(
        Schema.toStandardSchemaV1(UpdateInstanceAccessControlAttributeConfigurationResponseSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
