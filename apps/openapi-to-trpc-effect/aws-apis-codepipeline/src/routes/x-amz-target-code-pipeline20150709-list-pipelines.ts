import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListPipelinesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodePipeline20150709ListPipelinesRouter = t.router({
  postXAmzTargetCodePipeline20150709ListPipelines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListPipelinesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
