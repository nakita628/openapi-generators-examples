import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeRuntimeVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const runtimeVersionsRouter = t.router({
  postRuntimeVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DescribeRuntimeVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
