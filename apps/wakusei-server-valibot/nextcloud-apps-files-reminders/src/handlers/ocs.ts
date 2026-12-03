import { os } from '@orpc/server'
import * as v from 'valibot'
import { OCSMetaSchema } from '../components'

export const getOcsV2PhpAppsFilesRemindersApiVVersionFileId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_reminders/api/v{version}/{fileId}',
    tags: ['api'],
    summary: 'Get a reminder',
    successDescription: 'Reminder returned',
  })
  .input(
    v.object({
      version: v.pipe(v.string(), v.regex(/^1$/)),
      fileId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.object({ dueDate: v.nullable(v.string()) }) }),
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
    v.object({
      version: v.pipe(v.string(), v.regex(/^1$/)),
      fileId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      dueDate: v.pipe(v.string(), v.description('ISO 8601 formatted date time string')),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsFilesRemindersApiVVersionFileId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/files_reminders/api/v{version}/{fileId}',
    tags: ['api'],
    summary: 'Remove a reminder',
    successDescription: 'Reminder deleted successfully',
  })
  .input(
    v.object({
      version: v.pipe(v.string(), v.regex(/^1$/)),
      fileId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
