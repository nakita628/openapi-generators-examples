import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      fileId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'ID of the file' }),
      expirationTime: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'Duration until the link expires' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.object({ url: z.string() }) }) }))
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
    z.object({
      ocs: z.object({ meta: OCSMetaSchema, data: z.array(PendingFederatedCalendarSchema) }),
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsDavApiV1FederatedCalendarsPendingId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/dav/api/v1/federated_calendars/pending/{id}',
    tags: ['federated_calendar'],
    summary: 'Decline a pending federated calendar invitation',
    successDescription: 'Invitation declined successfully',
  })
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDavApiV1EventsUpcoming = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dav/api/v1/events/upcoming',
    tags: ['upcoming_events'],
    summary: 'Get information about upcoming events',
    successDescription: 'Upcoming events',
  })
  .input(z.object({ location: z.string().nullable().default(null).exactOptional() }))
  .output(
    z.object({
      ocs: z.object({
        meta: OCSMetaSchema,
        data: z.object({ events: z.array(UpcomingEventSchema) }),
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
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CurrentOutOfOfficeDataSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOcsV2PhpAppsDavApiV1OutOfOfficeUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}',
    tags: ['out_of_office'],
    summary: 'Get the configured out-of-office data of a user.',
    successDescription: 'Out-of-office data',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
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
    z.object({
      userId: z.string(),
      firstDay: z.string().meta({ description: 'First day of the absence in format `YYYY-MM-DD`' }),
      lastDay: z.string().meta({ description: 'Last day of the absence in format `YYYY-MM-DD`' }),
      status: z
        .string()
        .meta({ description: 'Short text that is set as user status during the absence' }),
      message: z
        .string()
        .meta({
          description: 'Longer multiline message that is shown to others during the absence',
        }),
      replacementUserId: z
        .string()
        .nullable()
        .meta({ description: 'User id of the replacement user' })
        .exactOptional(),
    }),
  )
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: OutOfOfficeDataSchema }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOcsV2PhpAppsDavApiV1OutOfOfficeUserId = os
  .route({
    method: 'DELETE',
    path: '/ocs/v2.php/apps/dav/api/v1/outOfOffice/{userId}',
    tags: ['out_of_office'],
    summary: 'Clear the out-of-office',
    successDescription: 'When the absence was cleared successfully',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }))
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
    z.object({
      target: z.string().meta({ description: 'calendar id' }),
      type: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'data format' })
        .exactOptional(),
      options: z
        .object({
          rangeStart: z.string(),
          rangeCount: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64().min(1n)),
        })
        .meta({ description: 'configuration options' })
        .exactOptional(),
      user: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'system user id' })
        .exactOptional(),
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
    z.object({
      transaction: z.string().meta({ description: 'client generated transaction id' }),
      target: z.string().meta({ description: 'calendar id' }),
      options: z
        .object({
          format: z.string().exactOptional(),
          validation: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
            .exactOptional(),
          errors: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.union([z.literal(0n), z.literal(1n)]))
            .exactOptional(),
          supersede: z.boolean().exactOptional(),
          showCreated: z.boolean().exactOptional(),
          showUpdated: z.boolean().exactOptional(),
          showSkipped: z.boolean().exactOptional(),
          showErrors: z.boolean().exactOptional(),
        })
        .meta({ description: 'configuration options' }),
      data: z.string().meta({ description: 'calendar data' }),
      user: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'system user id' })
        .exactOptional(),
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
    z.object({
      transaction: z.string().meta({ description: 'client generated transaction id' }),
      target: z.string().meta({ description: 'address book id' }),
      options: z
        .object({
          format: z.string().exactOptional(),
          validation: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.union([z.literal(0n), z.literal(1n), z.literal(2n)]))
            .exactOptional(),
          errors: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.union([z.literal(0n), z.literal(1n)]))
            .exactOptional(),
          supersede: z.boolean().exactOptional(),
        })
        .meta({ description: 'configuration options' }),
      data: z.string().meta({ description: 'contacts data' }),
      user: z
        .string()
        .nullable()
        .default(null)
        .meta({ description: 'system user id' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
