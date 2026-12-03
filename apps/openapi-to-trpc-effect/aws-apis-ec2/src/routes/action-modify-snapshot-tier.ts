import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionModifySnapshotTierRouter = t.router({
  getActionModifySnapshotTier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          SnapshotId: Schema.String,
          StorageTier: Schema.optionalKey(Schema.Literal('archive')),
          DryRun: Schema.optionalKey(Schema.Boolean),
          Action: Schema.Literal('ModifySnapshotTier'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifySnapshotTier: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifySnapshotTier'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
