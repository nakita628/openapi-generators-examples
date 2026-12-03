import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListGatewayGroupsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAlexaForBusinessListGatewayGroupsRouter = t.router({
  postXAmzTargetAlexaForBusinessListGatewayGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListGatewayGroupsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
