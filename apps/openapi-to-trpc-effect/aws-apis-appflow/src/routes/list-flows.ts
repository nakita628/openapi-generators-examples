import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListFlowsResponseSchema } from '../components'

const t = initTRPC.create()

export const listFlowsRouter = t.router({
  postListFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          maxResults: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListFlowsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
