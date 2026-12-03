import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FolderLockSchema, FolderLocksSchema } from '../components'

const t = initTRPC.create()

export const folderLocksRouter = t.router({
  getFolderLocks: t.procedure
    .input(v.object({ folder_id: v.string() }))
    .output(FolderLocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolderLocks: t.procedure
    .input(
      v.object({
        folder: v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the folder.'),
              v.metadata({ examples: ['1234567890'] }),
            ),
            type: v.pipe(
              v.string(),
              v.description(
                'The content type the lock is being applied to. Only `folder`\nis supported.',
              ),
              v.metadata({ examples: ['folder'] }),
            ),
          }),
          v.description('The folder to apply the lock to.'),
        ),
        locked_operations: v.optional(
          v.pipe(
            v.object({
              delete: v.pipe(
                v.boolean(),
                v.description('Whether deleting the folder should be locked.'),
                v.metadata({ examples: [true] }),
              ),
              move: v.pipe(
                v.boolean(),
                v.description('Whether moving the folder should be locked.'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description(
              'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
            ),
          ),
        ),
      }),
    )
    .output(FolderLockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFolderLocksFolderLockId: t.procedure
    .input(v.object({ folder_lock_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
