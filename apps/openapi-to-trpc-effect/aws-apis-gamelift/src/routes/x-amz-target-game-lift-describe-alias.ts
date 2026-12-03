import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeAliasInputSchema, DescribeAliasOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeAliasRouter = t.router({
  postXAmzTargetGameLiftDescribeAlias: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeAliasInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeAliasOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
