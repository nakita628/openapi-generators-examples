import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetDevEndpointsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetDevEndpointsRouter = t.router({
  postXAmzTargetAWSGlueGetDevEndpoints: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetDevEndpointsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
