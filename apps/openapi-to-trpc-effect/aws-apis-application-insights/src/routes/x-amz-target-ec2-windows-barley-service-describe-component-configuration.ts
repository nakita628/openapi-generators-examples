import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeComponentConfigurationRequestSchema,
  DescribeComponentConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeComponentConfigurationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeComponentConfiguration: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeComponentConfigurationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeComponentConfigurationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
