import { os } from '@orpc/server'
import * as z from 'zod'
import { OCSMetaSchema } from '../components'

export const getOcsV2PhpAppsFilesRemindersApiVVersionFileId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_reminders/api/v{version}/{fileId}',
    tags: ['api'],
    summary: 'Get a reminder',
    successDescription: 'Reminder returned',
  })
  .input(z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }))
  .output(
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.object({ dueDate: z.string().nullable() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOcsV2PhpAppsFilesRemindersApiVVersionFileId = os
  .route({
    method: 'PUT',
    path: '/ocs/v2.php/apps/files_reminders/api/v{version}/{fileId}',
    tags: ['api'],
    summary: 'Set a reminder',
    successDescription: 'Reminder updated',
  })
  .input(
    z.object({
      version: z.string().regex(/^1$/),
      fileId: z.coerce.bigint().pipe(z.int64()),
      dueDate: z.string().meta({ description: 'ISO 8601 formatted date time string' }),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesRemindersApiVVersionFileId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files_reminders/api/v{version}/{fileId}',
    tags: ['api'],
    summary: 'Remove a reminder',
    successDescription: 'Reminder deleted successfully',
  })
  .input(z.object({ version: z.string().regex(/^1$/), fileId: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
