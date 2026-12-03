import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListRegistriesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSGlueListRegistriesRouter = t.router({
  postXAmzTargetAWSGlueListRegistries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListRegistriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
