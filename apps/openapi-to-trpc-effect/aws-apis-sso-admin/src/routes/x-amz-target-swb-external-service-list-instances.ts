import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSWBExternalServiceListInstancesRouter = t.router({
  postXAmzTargetSWBExternalServiceListInstances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListInstancesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
