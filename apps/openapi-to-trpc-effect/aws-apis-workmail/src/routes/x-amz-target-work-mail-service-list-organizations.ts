import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListOrganizationsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListOrganizationsRouter = t.router({
  postXAmzTargetWorkMailServiceListOrganizations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListOrganizationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
