import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifyDBInstanceRouter = t.router({
  getActionModifyDBInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DBInstanceIdentifier: Schema.String,
          DBInstanceClass: Schema.optionalKey(Schema.String),
          ApplyImmediately: Schema.optionalKey(Schema.Boolean),
          PreferredMaintenanceWindow: Schema.optionalKey(Schema.String),
          AutoMinorVersionUpgrade: Schema.optionalKey(Schema.Boolean),
          NewDBInstanceIdentifier: Schema.optionalKey(Schema.String),
          CACertificateIdentifier: Schema.optionalKey(Schema.String),
          CopyTagsToSnapshot: Schema.optionalKey(Schema.Boolean),
          PromotionTier: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          EnablePerformanceInsights: Schema.optionalKey(Schema.Boolean),
          PerformanceInsightsKMSKeyId: Schema.optionalKey(Schema.String),
          Action: Schema.Literal('ModifyDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyDBInstance: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyDBInstance'),
          Version: Schema.Literal('2014-10-31'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
