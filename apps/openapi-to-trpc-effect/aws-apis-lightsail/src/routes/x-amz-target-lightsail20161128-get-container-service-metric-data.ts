import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetContainerServiceMetricDataRequestSchema,
  GetContainerServiceMetricDataResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContainerServiceMetricDataRouter = t.router({
  postXAmzTargetLightsail20161128GetContainerServiceMetricData: t.procedure
    .input(Schema.toStandardSchemaV1(GetContainerServiceMetricDataRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContainerServiceMetricDataResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
