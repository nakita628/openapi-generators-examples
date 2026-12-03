import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListVpcConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAppRunnerListVpcConnectorsRouter = t.router({
  postXAmzTargetAppRunnerListVpcConnectors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListVpcConnectorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
