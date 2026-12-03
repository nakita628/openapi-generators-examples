import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeGlobalTableSettingsInputSchema,
  DescribeGlobalTableSettingsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeGlobalTableSettingsRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeGlobalTableSettings: t.procedure
    .input(DescribeGlobalTableSettingsInputSchema)
    .output(DescribeGlobalTableSettingsOutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
