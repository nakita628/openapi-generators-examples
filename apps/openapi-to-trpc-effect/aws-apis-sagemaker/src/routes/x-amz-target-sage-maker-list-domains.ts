import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListDomainsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListDomainsRouter = t.router({
  postXAmzTargetSageMakerListDomains: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListDomainsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
