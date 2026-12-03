import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FolderLockSchema, FolderLocksSchema } from '../components'

const t = initTRPC.create()

export const folderLocksRouter = t.router({
  getFolderLocks: t.procedure
    .input(z.object({ folder_id: z.string() }))
    .output(FolderLocksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFolderLocks: t.procedure
    .input(
      z.object({
        locked_operations: z
          .object({
            move: z
              .boolean()
              .meta({
                description: 'Whether moving the folder should be locked.',
                examples: [true],
              }),
            delete: z
              .boolean()
              .meta({
                description: 'Whether deleting the folder should be locked.',
                examples: [true],
              }),
          })
          .meta({
            description:
              'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
          })
          .exactOptional(),
        folder: z
          .object({
            type: z
              .string()
              .meta({
                description:
                  'The content type the lock is being applied to. Only `folder`\nis supported.',
                examples: ['folder'],
              }),
            id: z.string().meta({ description: 'The ID of the folder.', examples: ['1234567890'] }),
          })
          .meta({ description: 'The folder to apply the lock to.' }),
      }),
    )
    .output(FolderLockSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFolderLocksFolderLockId: t.procedure
    .input(z.object({ folder_lock_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
