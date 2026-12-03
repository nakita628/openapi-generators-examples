import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  BackupListSchema,
  BackupModelSchema,
  CreateIndexFromBackupResponseSchema,
  DeletionProtectionSchema,
  IndexTagsSchema,
} from '../components'

const t = initTRPC.create()

export const backupsRouter = t.router({
  getBackups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
          paginationToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BackupListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBackupsBackupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ backup_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(BackupModelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBackupsBackupId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ backup_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postBackupsBackupIdCreateIndex: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          backup_id: Schema.String,
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 45, {
              expected: 'a string of at most 45 characters',
            }),
          ).annotate({
            description:
              "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
            jsonSchemaExamples: ['example-index'],
          }),
          tags: Schema.optionalKey(IndexTagsSchema),
          deletion_protection: Schema.optionalKey(DeletionProtectionSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CreateIndexFromBackupResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
