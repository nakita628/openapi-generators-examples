import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeGlobalTableSettingsInputSchema,
  DescribeGlobalTableSettingsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeGlobalTableSettingsRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeGlobalTableSettings: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeGlobalTableSettingsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeGlobalTableSettingsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
