import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      paginationToken: z.string().exactOptional(),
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
  .input(z.object({ backup_id: z.string() }))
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
  .input(z.object({ backup_id: z.string() }))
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
    z.object({
      backup_id: z.string(),
      name: z
        .string()
        .min(1)
        .max(45)
        .meta({
          description:
            "The name of the index. Resource name must be 1-45 characters long, start and end with an alphanumeric character, and consist only of lower case alphanumeric characters or '-'.\n",
          examples: ['example-index'],
        }),
      tags: IndexTagsSchema.exactOptional(),
      deletion_protection: DeletionProtectionSchema.exactOptional(),
    }),
  )
  .output(CreateIndexFromBackupResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
