import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeScriptInputSchema, DescribeScriptOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeScriptRouter = t.router({
  postXAmzTargetGameLiftDescribeScript: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeScriptInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeScriptOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
