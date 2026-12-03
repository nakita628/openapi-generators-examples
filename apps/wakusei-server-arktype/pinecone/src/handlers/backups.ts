import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BackupListSchema,
  BackupModelSchema,
  CreateIndexFromBackupResponseSchema,
  DeletionProtectionSchema,
  IndexTagsSchema,
} from '../components'

export const getBackups = os
  .route({
    method: 'GET',
    path: '/backups',
    tags: ['Manage Indexes'],
    summary: 'List backups for all indexes in a project',
    description: 'List all backups for a project.',
    successDescription:
      'This operation returns a list of all the backups for the given index that you have previously created.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'paginationToken?': type('string'),
    }),
  )
  .output(BackupListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBackupsBackupId = os
  .route({
    method: 'GET',
    path: '/backups/{backup_id}',
    tags: ['Manage Indexes'],
    summary: 'Describe a backup',
    description: 'Get a description of a backup.',
    successDescription: 'Configuration information and deployment status of the backup.',
  })
  .input(type({ backup_id: type('string') }))
  .output(BackupModelSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBackupsBackupId = os
  .route({
    method: 'DELETE',
    path: '/backups/{backup_id}',
    tags: ['Manage Indexes'],
    summary: 'Delete a backup',
    description: 'Delete a backup.',
    successStatus: 202,
    successDescription: 'The request to delete the backup has been accepted.',
  })
  .input(type({ backup_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBackupsBackupIdCreateIndex = os
  .route({
    method: 'POST',
    path: '/backups/{backup_id}/create-index',
    tags: ['Manage Indexes'],
    summary: 'Create an index from a backup',
    description: 'Create an index from a backup.',
    successStatus: 202,
    successDescription: 'The request to create the index has been accepted.',
  })
  .input(
    type({
      backup_id: type('string'),
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))
        .describe(
          "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
        ),
      'tags?': IndexTagsSchema,
      'deletion_protection?': DeletionProtectionSchema,
    }),
  )
  .output(CreateIndexFromBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
