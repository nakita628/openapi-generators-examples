import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionRestoreSnapshotTierRouter = t.router({
  getActionRestoreSnapshotTier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SnapshotId: Schema.String,
          TemporaryRestoreDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          PermanentRestore: Schema.optionalKey(Schema.Boolean),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('RestoreSnapshotTier'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreSnapshotTier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RestoreSnapshotTier'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
