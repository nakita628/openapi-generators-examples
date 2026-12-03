import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListStreamProcessorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceListStreamProcessorsRouter = t.router({
  postXAmzTargetRekognitionServiceListStreamProcessors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListStreamProcessorsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
