import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ folder_id: type('string') }))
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
    type({
      'locked_operations?': type({
        move: type('boolean').describe('Whether moving the folder should be locked.'),
        delete: type('boolean').describe('Whether deleting the folder should be locked.'),
      }).describe(
        'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
      ),
      folder: type({
        type: type('string').describe(
          'The content type the lock is being applied to. Only `folder`\nis supported.',
        ),
        id: type('string').describe('The ID of the folder.'),
      }).describe('The folder to apply the lock to.'),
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
  .input(type({ folder_lock_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
