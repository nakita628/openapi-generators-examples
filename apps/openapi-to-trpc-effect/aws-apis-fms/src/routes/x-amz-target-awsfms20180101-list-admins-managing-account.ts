import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListAdminsManagingAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSFMS20180101ListAdminsManagingAccountRouter = t.router({
  postXAmzTargetAWSFMS20180101ListAdminsManagingAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListAdminsManagingAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
