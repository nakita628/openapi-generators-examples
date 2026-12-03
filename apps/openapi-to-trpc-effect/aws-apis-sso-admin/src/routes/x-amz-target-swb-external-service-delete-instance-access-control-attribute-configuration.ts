import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteInstanceAccessControlAttributeConfigurationRequestSchema,
  DeleteInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfigurationRouter =
  t.router({
    postXAmzTargetSWBExternalServiceDeleteInstanceAccessControlAttributeConfiguration: t.procedure
      .input(
        Schema.toStandardSchemaV1(DeleteInstanceAccessControlAttributeConfigurationRequestSchema),
      )
      .output(
        Schema.toStandardSchemaV1(DeleteInstanceAccessControlAttributeConfigurationResponseSchema),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
