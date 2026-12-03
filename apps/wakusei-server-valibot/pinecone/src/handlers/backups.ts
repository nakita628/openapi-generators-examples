import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      paginationToken: v.optional(v.string()),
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
  .input(v.object({ backup_id: v.string() }))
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
  .input(v.object({ backup_id: v.string() }))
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
    v.object({
      backup_id: v.string(),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(45)),
        v.description(
          "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
        ),
        v.metadata({ examples: ['example-index'] }),
      ),
      tags: v.optional(IndexTagsSchema),
      deletion_protection: v.optional(DeletionProtectionSchema),
    }),
  )
  .output(CreateIndexFromBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
