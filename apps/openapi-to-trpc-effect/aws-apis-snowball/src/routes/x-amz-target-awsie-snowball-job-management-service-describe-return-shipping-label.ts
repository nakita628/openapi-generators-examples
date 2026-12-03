import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeReturnShippingLabelRequestSchema,
  DescribeReturnShippingLabelResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabelRouter =
  t.router({
    postXAmzTargetAWSIESnowballJobManagementServiceDescribeReturnShippingLabel: t.procedure
      .input(Schema.toStandardSchemaV1(DescribeReturnShippingLabelRequestSchema))
      .output(Schema.toStandardSchemaV1(DescribeReturnShippingLabelResultSchema))
      .mutation(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  })
