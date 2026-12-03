import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListGraphsResponseSchema } from '../components'

const t = initTRPC.create()

export const graphsRouter = t.router({
  postGraphsList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGraphsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
