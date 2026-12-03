import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeGameServerInputSchema, DescribeGameServerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftDescribeGameServerRouter = t.router({
  postXAmzTargetGameLiftDescribeGameServer: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeGameServerInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeGameServerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
