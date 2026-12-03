import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateReturnShippingLabelRequestSchema,
  CreateReturnShippingLabelResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabelRouter = t.router({
  postXAmzTargetAWSIESnowballJobManagementServiceCreateReturnShippingLabel: t.procedure
    .input(Schema.toStandardSchemaV1(CreateReturnShippingLabelRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateReturnShippingLabelResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
