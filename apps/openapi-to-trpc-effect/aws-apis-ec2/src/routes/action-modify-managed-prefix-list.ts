import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddPrefixListEntrySchema, RemovePrefixListEntrySchema } from '../components'

const t = initTRPC.create()

export const ActionModifyManagedPrefixListRouter = t.router({
  getActionModifyManagedPrefixList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          DryRun: Schema.optionalKey(Schema.Boolean),
          PrefixListId: Schema.String,
          CurrentVersion: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          PrefixListName: Schema.optionalKey(Schema.String),
          AddEntry: Schema.optionalKey(
            Schema.Array(AddPrefixListEntrySchema).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(100),
            ),
          ),
          RemoveEntry: Schema.optionalKey(
            Schema.Array(RemovePrefixListEntrySchema).check(
              Schema.isMinLength(0),
              Schema.isMaxLength(100),
            ),
          ),
          MaxEntries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          Action: Schema.Literal('ModifyManagedPrefixList'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionModifyManagedPrefixList: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Action: Schema.Literal('ModifyManagedPrefixList'),
          Version: Schema.Literal('2016-11-15'),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
