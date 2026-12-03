import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFleetPortSettingsInputSchema,
  DescribeFleetPortSettingsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeFleetPortSettingsRouter = t.router({
  postXAmzTargetGameLiftDescribeFleetPortSettings: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFleetPortSettingsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeFleetPortSettingsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
