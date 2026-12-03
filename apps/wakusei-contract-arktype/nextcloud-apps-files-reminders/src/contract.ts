import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { OCSMetaSchema } from './components'

export const contract = {
  getOcsV2PhpAppsFilesRemindersApiVVersionFileId: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_reminders/api/v{version}/{fileId}',
      tags: ['api'],
      summary: 'Get a reminder',
      successDescription: 'Reminder returned',
    })
    .input(
      type({
        version: type('string').and(/^1$/),
        fileId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ dueDate: 'string | null' }) }) })),
  putOcsV2PhpAppsFilesRemindersApiVVersionFileId: oc
    .route({
      method: 'PUT',
      path: '/ocs/v2.php/apps/files_reminders/api/v{version}/{fileId}',
      tags: ['api'],
      summary: 'Set a reminder',
      successDescription: 'Reminder updated',
    })
    .input(
      type({
        version: type('string').and(/^1$/),
        fileId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        dueDate: type('string').describe('ISO 8601 formatted date time string'),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
  deleteOcsV2PhpAppsFilesRemindersApiVVersionFileId: oc
    .route({
      method: 'DELETE',
      path: '/ocs/v2.php/apps/files_reminders/api/v{version}/{fileId}',
      tags: ['api'],
      summary: 'Remove a reminder',
      successDescription: 'Reminder deleted successfully',
    })
    .input(
      type({
        version: type('string').and(/^1$/),
        fileId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown' }) })),
}
