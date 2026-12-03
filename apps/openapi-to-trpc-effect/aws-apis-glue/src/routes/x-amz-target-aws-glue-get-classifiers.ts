import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetClassifiersResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueGetClassifiersRouter = t.router({
  postXAmzTargetAWSGlueGetClassifiers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetClassifiersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
