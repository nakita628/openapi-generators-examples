import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionApplyPendingMaintenanceActionRouter = t.router({
  getActionApplyPendingMaintenanceAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ResourceIdentifier: Schema.String,
          ApplyAction: Schema.String,
          OptInType: Schema.String,
          Action: Schema.Literal('ApplyPendingMaintenanceAction'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionApplyPendingMaintenanceAction: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ApplyPendingMaintenanceAction'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
