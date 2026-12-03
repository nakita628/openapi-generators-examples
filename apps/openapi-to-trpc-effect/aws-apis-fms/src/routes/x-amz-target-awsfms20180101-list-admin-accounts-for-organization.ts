import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAdminAccountsForOrganizationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAdminAccountsForOrganizationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
