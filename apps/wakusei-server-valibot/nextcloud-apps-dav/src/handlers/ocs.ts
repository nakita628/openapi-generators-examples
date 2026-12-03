import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      fileId: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('ID of the file'),
      ),
      expirationTime: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Duration until the link expires'),
        ),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.object({ url: v.string() }) }) }))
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
    v.object({
      ocs: v.object({ meta: OCSMetaSchema, data: v.array(PendingFederatedCalendarSchema) }),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDavApiV1EventsUpcoming = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dav/api/v1/events/upcoming',
    tags: ['upcoming_events'],
    summary: 'Get information about upcoming events',
    successDescription: 'Upcoming events',
  })
  .input(v.object({ location: v.optional(v.optional(v.nullable(v.string()), null)) }))
  .output(
    v.object({
      ocs: v.object({
        meta: OCSMetaSchema,
        data: v.object({ events: v.array(UpcomingEventSchema) }),
      }),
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
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}',
    tags: ['out_of_office'],
    summary: 'Get the configured out-of-office data of a user.',
    successDescription: 'Out-of-office data',
  })
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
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
    v.object({
      userId: v.string(),
      firstDay: v.pipe(
        v.string(),
        v.description('First day of the absence in format `YYYY-MM-DD`'),
      ),
      lastDay: v.pipe(v.string(), v.description('Last day of the absence in format `YYYY-MM-DD`')),
      status: v.pipe(
        v.string(),
        v.description('Short text that is set as user status during the absence'),
      ),
      message: v.pipe(
        v.string(),
        v.description('Longer multiline message that is shown to others during the absence'),
      ),
      replacementUserId: v.optional(
        v.pipe(v.nullable(v.string()), v.description('User id of the replacement user')),
      ),
    }),
  )
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}',
    tags: ['out_of_office'],
    summary: 'Clear the out-of-office',
    successDescription: 'When the absence was cleared successfully',
  })
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.nullable(v.any()) }) }))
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
    v.object({
      target: v.pipe(v.string(), v.description('calendar id')),
      type: v.pipe(v.optional(v.nullable(v.string()), null), v.description('data format')),
      options: v.optional(
        v.pipe(
          v.object({
            rangeStart: v.string(),
            rangeCount: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
              v.minValue(1n),
            ),
          }),
          v.description('configuration options'),
        ),
      ),
      user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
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
    v.object({
      transaction: v.pipe(v.string(), v.description('client generated transaction id')),
      target: v.pipe(v.string(), v.description('calendar id')),
      options: v.pipe(
        v.partial(
          v.object({
            format: v.string(),
            validation: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
            ),
            errors: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            supersede: v.boolean(),
            showCreated: v.boolean(),
            showUpdated: v.boolean(),
            showSkipped: v.boolean(),
            showErrors: v.boolean(),
          }),
        ),
        v.description('configuration options'),
      ),
      data: v.pipe(v.string(), v.description('calendar data')),
      user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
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
    v.object({
      transaction: v.pipe(v.string(), v.description('client generated transaction id')),
      target: v.pipe(v.string(), v.description('address book id')),
      options: v.pipe(
        v.partial(
          v.object({
            format: v.string(),
            validation: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n), v.literal(2n)]),
            ),
            errors: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.union([v.literal(0n), v.literal(1n)]),
            ),
            supersede: v.boolean(),
          }),
        ),
        v.description('configuration options'),
      ),
      data: v.pipe(v.string(), v.description('contacts data')),
      user: v.pipe(v.optional(v.nullable(v.string()), null), v.description('system user id')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
