import { os } from '@orpc/server'
import * as v from 'valibot'
import { FolderLockSchema, FolderLocksSchema } from '../components'

export const getFolderLocks = os
  .route({
    method: 'GET',
    path: '/folder_locks',
    tags: ['Folder Locks'],
    summary: 'List folder locks',
    description:
      'Retrieves folder lock details for a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
    successDescription:
      'Returns details for all folder locks applied to the folder, including the\nlock type and user that applied the lock.',
  })
  .input(v.object({ folder_id: v.string() }))
  .output(FolderLocksSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postFolderLocks = os
  .route({
    method: 'POST',
    path: '/folder_locks',
    tags: ['Folder Locks'],
    summary: 'Create folder lock',
    description:
      'Creates a folder lock on a folder, preventing it from being moved and/or\ndeleted.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
    successDescription:
      'Returns the instance of the folder lock that was applied to the folder,\nincluding the user that applied the lock and the operations set.',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteFolderLocksFolderLockId = os
  .route({
    method: 'DELETE',
    path: '/folder_locks/{folder_lock_id}',
    tags: ['Folder Locks'],
    summary: 'Delete folder lock',
    description:
      'Deletes a folder lock on a given folder.\n\nYou must be authenticated as the owner or co-owner of the folder to\nuse this endpoint.',
    successStatus: 204,
    successDescription: 'Returns an empty response when the folder lock is successfully deleted.',
  })
  .input(v.object({ folder_lock_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
