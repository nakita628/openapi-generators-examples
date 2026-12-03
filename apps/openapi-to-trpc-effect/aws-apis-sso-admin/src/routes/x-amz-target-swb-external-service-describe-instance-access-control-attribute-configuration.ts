import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeInstanceAccessControlAttributeConfigurationRequestSchema,
  DescribeInstanceAccessControlAttributeConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfigurationRouter =
  t.router({
    postXAmzTargetSWBExternalServiceDescribeInstanceAccessControlAttributeConfiguration: t.procedure
      .input(
        Schema.toStandardSchemaV1(DescribeInstanceAccessControlAttributeConfigurationRequestSchema),
      )
      .output(
        Schema.toStandardSchemaV1(
          DescribeInstanceAccessControlAttributeConfigurationResponseSchema,
        ),
      )
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
