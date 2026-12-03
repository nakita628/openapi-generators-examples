import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListContainersOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901ListContainersRouter = t.router({
  postXAmzTargetMediaStore20170901ListContainers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListContainersOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
