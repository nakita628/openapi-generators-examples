import { os } from '@orpc/server'
import { BulkIdsDtoSchema, TrashResponseDtoSchema } from '../components'

export const postTrashEmpty = os
  .route({
    method: 'POST',
    path: '/trash/empty',
    tags: ['Trash'],
    summary: 'Empty trash',
    description: 'Permanently delete all items in the trash.',
  })
  .output(TrashResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrashRestore = os
  .route({
    method: 'POST',
    path: '/trash/restore',
    tags: ['Trash'],
    summary: 'Restore trash',
    description: 'Restore all items in the trash.',
  })
  .output(TrashResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTrashRestoreAssets = os
  .route({
    method: 'POST',
    path: '/trash/restore/assets',
    tags: ['Trash'],
    summary: 'Restore assets',
    description: 'Restore specific assets from the trash.',
  })
  .input(BulkIdsDtoSchema)
  .output(TrashResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
