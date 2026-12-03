import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeRulesPackagesRequestSchema,
  DescribeRulesPackagesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceDescribeRulesPackagesRouter = t.router({
  postXAmzTargetInspectorServiceDescribeRulesPackages: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeRulesPackagesRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeRulesPackagesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
