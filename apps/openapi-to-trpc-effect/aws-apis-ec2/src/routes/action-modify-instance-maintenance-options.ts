import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyInstanceMaintenanceOptionsRouter = t.router({
  getActionModifyInstanceMaintenanceOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          InstanceId: Schema.String,
          AutoRecovery: Schema.optionalKey(Schema.Literals(['disabled', 'default'])),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifyInstanceMaintenanceOptions'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyInstanceMaintenanceOptions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyInstanceMaintenanceOptions'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
