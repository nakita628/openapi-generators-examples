import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListServicesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetServiceQuotasV20190624ListServicesRouter = t.router({
  postXAmzTargetServiceQuotasV20190624ListServices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListServicesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
