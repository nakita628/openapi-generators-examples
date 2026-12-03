import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const ActionRestoreManagedPrefixListVersionRouter = t.router({
  getActionRestoreManagedPrefixListVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          PrefixListId: Schema.String,
          PreviousVersion: Schema.Number.check(Schema.isInt()),
          CurrentVersion: Schema.Number.check(Schema.isInt()),
          Action: Schema.Literal('RestoreManagedPrefixListVersion'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionRestoreManagedPrefixListVersion: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('RestoreManagedPrefixListVersion'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
