import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { FolderLockSchema, FolderLocksSchema } from '../components'

const t = initTRPC.create()

export const folderLocksRouter = t.router({
  getFolderLocks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(FolderLocksSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolderLocks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locked_operations: Schema.optionalKey(
            Schema.Struct({
              move: Schema.Boolean.annotate({
                description: 'Whether moving the folder should be locked.',
                jsonSchemaExamples: [true],
              }),
              delete: Schema.Boolean.annotate({
                description: 'Whether deleting the folder should be locked.',
                jsonSchemaExamples: [true],
              }),
            }).annotate({
              description:
                'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
            }),
          ),
          folder: Schema.Struct({
            type: Schema.String.annotate({
              description:
                'The content type the lock is being applied to. Only `folder`\nis supported.',
              jsonSchemaExamples: ['folder'],
            }),
            id: Schema.String.annotate({
              description: 'The ID of the folder.',
              jsonSchemaExamples: ['1234567890'],
            }),
          }).annotate({ description: 'The folder to apply the lock to.' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FolderLockSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFolderLocksFolderLockId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ folder_lock_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
