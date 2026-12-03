import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CurrentOutOfOfficeDataSchema,
  OCSMetaSchema,
  OutOfOfficeDataSchema,
  PendingFederatedCalendarSchema,
  UpcomingEventSchema,
} from '../components'

export const postOcsV2PhpAppsDavApiV1Direct = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/dav/api/v1/direct',
    tags: ['direct'],
    summary: 'Get a direct link to a file',
    successDescription: 'Direct link returned',
  })
  .input(
    type({
      fileId: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('ID of the file'),
      'expirationTime?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Duration until the link expires'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type({ url: 'string' }) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDavApiV1FederatedCalendarsPending = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending',
    tags: ['federated_calendar'],
    summary: 'Get the pending federated calendar invitations of the current user',
    successDescription: 'Pending federated calendar invitations',
  })
  .output(
    type({
      ocs: type({ meta: OCSMetaSchema, data: type(PendingFederatedCalendarSchema).array() }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/{id}',
    tags: ['federated_calendar'],
    summary: 'Accept a pending federated calendar invitation',
    successDescription: 'Invitation accepted successfully',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/{id}',
    tags: ['federated_calendar'],
    summary: 'Decline a pending federated calendar invitation',
    successDescription: 'Invitation declined successfully',
  })
  .input(
    type({
      id: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDavApiV1EventsUpcoming = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dav/api/v1/events/upcoming',
    tags: ['upcoming_events'],
    summary: 'Get information about upcoming events',
    successDescription: 'Upcoming events',
  })
  .input(type({ 'location?': type('string | null') }))
  .output(
    type({
      ocs: type({ meta: OCSMetaSchema, data: type({ events: type(UpcomingEventSchema).array() }) }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserIdNow = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}/now',
    tags: ['out_of_office'],
    summary: 'Get the currently configured out-of-office data of a user',
    successDescription: 'Out-of-office data',
  })
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}',
    tags: ['out_of_office'],
    summary: 'Get the configured out-of-office data of a user.',
    successDescription: 'Out-of-office data',
  })
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpAppsDavApiV1OutOfOfficeUserId = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}',
    tags: ['out_of_office'],
    summary: 'Set out-of-office absence',
    successDescription: 'Absence data',
  })
  .input(
    type({
      userId: type('string'),
      firstDay: type('string').describe('First day of the absence in format `YYYY-MM-DD`'),
      lastDay: type('string').describe('Last day of the absence in format `YYYY-MM-DD`'),
      status: type('string').describe('Short text that is set as user status during the absence'),
      message: type('string').describe(
        'Longer multiline message that is shown to others during the absence',
      ),
      'replacementUserId?': type('string | null').describe('User id of the replacement user'),
    }),
  )
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}',
    tags: ['out_of_office'],
    summary: 'Clear the out-of-office',
    successDescription: 'When the absence was cleared successfully',
  })
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: 'unknown | null' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCalendarExport = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/calendar/export',
    tags: ['calendar_export'],
    summary: 'Export calendar data',
    successDescription: 'data in requested format',
  })
  .input(
    type({
      target: type('string').describe('calendar id'),
      'type?': type('string | null').describe('data format'),
      'options?': type({
        rangeStart: 'string',
        rangeCount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      }).describe('configuration options'),
      'user?': type('string | null').describe('system user id'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpCalendarImport = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/calendar/import',
    tags: ['calendar_import'],
    summary: 'Import calendar data',
    successDescription: 'NDJSON stream of import event objects',
  })
  .input(
    type({
      transaction: type('string').describe('client generated transaction id'),
      target: type('string').describe('calendar id'),
      options: type({
        'format?': 'string',
        'validation?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n | 2n'),
        'errors?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'supersede?': 'boolean',
        'showCreated?': 'boolean',
        'showUpdated?': 'boolean',
        'showSkipped?': 'boolean',
        'showErrors?': 'boolean',
      }).describe('configuration options'),
      data: type('string').describe('calendar data'),
      'user?': type('string | null').describe('system user id'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOcsV2PhpContactsImport = os
  .route({
    method: 'POST',
    path: '/ocs/v2.php/contacts/import',
    tags: ['contacts_import'],
    summary: 'Import contacts data',
    successDescription: 'NDJSON stream of import event objects',
  })
  .input(
    type({
      transaction: type('string').describe('client generated transaction id'),
      target: type('string').describe('address book id'),
      options: type({
        'format?': 'string',
        'validation?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n | 2n'),
        'errors?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .to('0n | 1n'),
        'supersede?': 'boolean',
      }).describe('configuration options'),
      data: type('string').describe('contacts data'),
      'user?': type('string | null').describe('system user id'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
