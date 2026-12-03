import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionDeleteNetworkInterfacePermissionRouter = t.router({
  getActionDeleteNetworkInterfacePermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          NetworkInterfacePermissionId: Schema.String,
          Force: Schema.optionalKey(Schema.Boolean),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('DeleteNetworkInterfacePermission'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionDeleteNetworkInterfacePermission: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('DeleteNetworkInterfacePermission'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
