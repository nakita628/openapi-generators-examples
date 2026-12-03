import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionCreateNetworkInterfacePermissionRouter = t.router({
  getActionCreateNetworkInterfacePermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NetworkInterfaceId: Schema.String,
          AwsAccountId: Schema.optionalKey(Schema.String),
          AwsService: Schema.optionalKey(Schema.String),
          Permission: Schema.Literals(['INSTANCE-ATTACH', 'EIP-ASSOCIATE']),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('CreateNetworkInterfacePermission'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionCreateNetworkInterfacePermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('CreateNetworkInterfacePermission'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
